"""API FastAPI simulant la passerelle ui/api."""

from __future__ import annotations

import asyncio
import random
from datetime import datetime, timedelta
import secrets
from typing import Dict, List

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


class Event(BaseModel):
    orbit: str
    kind: str
    payload: dict


class CommandRequest(BaseModel):
    command: str


class LoginRequest(BaseModel):
    profile_id: str
    passcode: str


class LoginResponse(BaseModel):
    token: str
    profile_id: str
    expires_in: int


class PlanRequest(BaseModel):
    scope: str
    objective: str | None = None


class PlanStep(BaseModel):
    id: str
    phase: str
    action: str
    tool: str
    status: str = "pending"


class PlanLog(BaseModel):
    timestamp: float
    message: str
    level: str = "info"


class Plan(BaseModel):
    plan_id: str
    scope: str
    objective: str | None = None
    steps: List[PlanStep]
    status: str = "draft"
    created_at: float
    updated_at: float
    last_log: PlanLog | None = None
    logs: List[PlanLog] = []


app = FastAPI(title="Helix UI API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Importer le router des attaques réelles
try:
    from real_exploits import router as real_attacks_router
    app.include_router(real_attacks_router)
except ImportError:
    # Si les modules d'attaques réelles ne sont pas disponibles, continuer sans
    pass


class EventBus:
    def __init__(self) -> None:
        self.connections: List[WebSocket] = []
        self.lock = asyncio.Lock()

    async def register(self, websocket: WebSocket) -> None:
        await websocket.accept()
        async with self.lock:
            self.connections.append(websocket)

    async def unregister(self, websocket: WebSocket) -> None:
        async with self.lock:
            if websocket in self.connections:
                self.connections.remove(websocket)

    async def broadcast(self, event: Event) -> None:
        disconnected: List[WebSocket] = []
        async with self.lock:
            for ws in self.connections:
                try:
                    await ws.send_json(event.dict())
                except WebSocketDisconnect:
                    disconnected.append(ws)
        for ws in disconnected:
            await self.unregister(ws)


bus = EventBus()
plans: Dict[str, Plan] = {}
tokens: Dict[str, datetime] = {}


@app.get("/healthz")
async def healthz() -> dict:
    return {"status": "ok"}


@app.post("/events")
async def push_event(event: Event) -> dict:
    await bus.broadcast(event)
    return {"status": "broadcasted"}


@app.post("/command")
async def run_command(request: CommandRequest) -> dict:
    """Exécution réelle de commande."""
    import subprocess
    import shlex
    
    try:
        # Sécurité : valider la commande (whitelist)
        allowed_commands = ["nmap", "hydra", "msfconsole", "sqlmap", "whoami", "id", "pwd", "ls", "cat"]
        command_parts = shlex.split(request.command)
        if not command_parts or command_parts[0] not in allowed_commands:
            return {"output": f"Commande non autorisée: {command_parts[0] if command_parts else 'vide'}", "status": "error"}
        
        # Exécuter la commande
        process = await asyncio.create_subprocess_exec(
            *command_parts,
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE
        )
        stdout, stderr = await asyncio.wait_for(process.communicate(), timeout=300)
        output = stdout.decode('utf-8', errors='ignore') + stderr.decode('utf-8', errors='ignore')
        
        await bus.broadcast(
            Event(
                orbit="core",
                kind="command",
                payload={"command": request.command, "status": "ok", "output": output[:500]},
            )
        )
        return {"output": output, "status": "ok"}
    except asyncio.TimeoutError:
        return {"output": "Timeout: commande a pris plus de 5 minutes", "status": "error"}
    except Exception as e:
        return {"output": f"Erreur: {str(e)}", "status": "error"}


def _now_ts() -> float:
    return datetime.utcnow().timestamp()


def _build_plan(scope: str, objective: str | None) -> Plan:
    base_steps = [
        PlanStep(
            id="recon",
            phase="Reconnaissance",
            action=f"Scanner {scope} (nmap -sV)",
            tool="nmap",
        ),
        PlanStep(
            id="exploit",
            phase="Exploitation",
            action="Exploiter service vulnérable",
            tool="metasploit",
        ),
        PlanStep(
            id="post",
            phase="Post-Exploitation",
            action="Collecte preuves + persistance",
            tool="impacket",
        ),
    ]
    plan_id = f"plan-{len(plans)+1}"
    now = _now_ts()
    return Plan(
        plan_id=plan_id,
        scope=scope,
        objective=objective,
        steps=base_steps,
        created_at=now,
        updated_at=now,
        logs=[],
        last_log=None,
    )


def _append_log(plan: Plan, message: str, level: str = "info") -> PlanLog:
    entry = PlanLog(timestamp=_now_ts(), message=message, level=level)
    plan.logs.append(entry)
    plan.last_log = entry
    plan.updated_at = entry.timestamp
    return entry


async def _record_log(plan: Plan, message: str, level: str = "info") -> None:
    entry = _append_log(plan, message, level)
    await bus.broadcast(
        Event(
            orbit="exploit",
            kind="plan-log",
            payload={
                "plan_id": plan.plan_id,
                "message": entry.message,
                "timestamp": entry.timestamp,
                "level": entry.level,
            },
        )
    )


@app.get("/ai/plans", response_model=List[Plan])
async def list_plans() -> List[Plan]:
    return list(plans.values())


@app.get("/ai/plans/{plan_id}", response_model=Plan)
async def get_plan(plan_id: str) -> Plan:
    plan = plans.get(plan_id)
    if not plan:
        raise HTTPException(status_code=404, detail="Plan introuvable")
    return plan


@app.get("/ai/plans/{plan_id}/logs", response_model=List[PlanLog])
async def get_plan_logs(plan_id: str) -> List[PlanLog]:
    plan = plans.get(plan_id)
    if not plan:
        raise HTTPException(status_code=404, detail="Plan introuvable")
    return plan.logs


@app.post("/ai/plan", response_model=Plan)
async def create_plan(request: PlanRequest) -> Plan:
    plan = _build_plan(request.scope, request.objective)
    plans[plan.plan_id] = plan
    await bus.broadcast(
        Event(
            orbit="recon",
            kind="plan",
            payload={"plan_id": plan.plan_id, "scope": plan.scope},
        )
    )
    return plan


async def _run_plan_steps(plan: Plan) -> None:
    plan.status = "running"
    await _record_log(plan, f"Démarrage du plan {plan.plan_id} sur {plan.scope}")
    await bus.broadcast(
        Event(
            orbit="core",
            kind="plan-status",
            payload={"plan_id": plan.plan_id, "status": plan.status},
        )
    )
    for step in plan.steps:
        step.status = "running"
        await _record_log(plan, f"[{step.phase}] Lancement de {step.action} via {step.tool}")
        await bus.broadcast(
            Event(
                orbit="exploit",
                kind="plan-step",
                payload={
                    "plan_id": plan.plan_id,
                    "step": step.id,
                    "phase": step.phase,
                    "status": step.status,
                },
            )
        )
        await bus.broadcast(
            Event(
                orbit="exploit",
                kind="plan-log",
                payload={
                    "plan_id": plan.plan_id,
                    "message": f"{step.tool} en cours sur {plan.scope}",
                    "level": "info",
                },
            )
        )
        await asyncio.sleep(1.5)
        step.status = "done"
        await _record_log(plan, f"[{step.phase}] Étape terminée")
    plan.status = "completed"
    await _record_log(plan, f"Plan {plan.plan_id} terminé")
    await bus.broadcast(
        Event(
            orbit="post",
            kind="plan-complete",
            payload={"plan_id": plan.plan_id},
        )
    )


@app.post("/ai/plans/{plan_id}/run", response_model=Plan)
async def run_plan(plan_id: str) -> Plan:
    plan = plans.get(plan_id)
    if not plan:
        raise HTTPException(status_code=404, detail="Plan introuvable")
    asyncio.create_task(_run_plan_steps(plan))
    return plan


@app.post("/auth/login", response_model=LoginResponse)
async def auth_login(request: LoginRequest) -> LoginResponse:
    if request.passcode.strip() != "1337":
        raise HTTPException(status_code=401, detail="Code invalide")
    token = secrets.token_hex(16)
    expires_in = 3600
    tokens[token] = datetime.utcnow() + timedelta(seconds=expires_in)
    await bus.broadcast(
        Event(
            orbit="core",
            kind="auth",
            payload={"profile_id": request.profile_id, "status": "login"},
        )
    )
    return LoginResponse(token=token, profile_id=request.profile_id, expires_in=expires_in)


@app.get("/auth/verify")
async def auth_verify(authorization: str | None = Header(None)) -> dict:
    """Vérifie la validité d'un token."""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Token manquant")
    token = authorization.replace("Bearer ", "")
    expires_at = tokens.get(token)
    if not expires_at or expires_at < datetime.utcnow():
        raise HTTPException(status_code=401, detail="Token expiré ou invalide")
    return {"status": "valid", "expires_at": expires_at.isoformat()}


# ⚠️ FONCTION DE SIMULATION SUPPRIMÉE
# Les événements simulés sont complètement désactivés.
# Seuls les événements réels provenant des attaques seront diffusés via WebSocket.


@app.websocket("/ws/nexus")
async def websocket_endpoint(websocket: WebSocket) -> None:
    await bus.register(websocket)
    try:
        # Envoie un événement de bienvenue
        await websocket.send_json({
            "orbit": "core",
            "kind": "welcome",
            "payload": {"message": "Connected to Helix Nexus - Real attacks only"},
        })
        while True:
            await asyncio.sleep(3600)
    except WebSocketDisconnect:
        await bus.unregister(websocket)

