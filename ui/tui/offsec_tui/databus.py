"""Bus d'événements Helix Nexus (stub asyncio + websocket)."""

from __future__ import annotations

import asyncio
import contextlib
from dataclasses import dataclass
from typing import AsyncIterator, Dict, List, Optional

import websockets

DEFAULT_WS_URL = "ws://localhost:8787/ws/nexus"


@dataclass(slots=True)
class NexusEvent:
    """Événement transmis à l'UI."""

    orbit: str
    kind: str
    payload: Dict


async def event_stream(url: str = DEFAULT_WS_URL) -> AsyncIterator[NexusEvent]:
    """Écoute un websocket et produit des NexusEvent."""
    while True:
        try:
            async with websockets.connect(url, ping_interval=30) as ws:
                async for message in ws:
                    yield _parse_message(message)
        except (OSError, websockets.WebSocketException):
            await asyncio.sleep(2)


def _parse_message(message: str) -> NexusEvent:
    import json

    try:
        data = json.loads(message)
    except json.JSONDecodeError:
        data = {"orbit": "core", "kind": "log", "payload": {"message": message}}

    return NexusEvent(
        orbit=data.get("orbit", "core"),
        kind=data.get("kind", "log"),
        payload=data.get("payload", {}),
    )


async def mock_event_stream(delay: float = 2.5) -> AsyncIterator[NexusEvent]:
    """Génère des événements factices pour les tests hors backend."""

    samples: List[NexusEvent] = [
        NexusEvent("core", "status", {"opsec": "stealth", "mission": "Dark Helix"}),
        NexusEvent("recon", "scan", {"target": "10.10.0.5", "ports": [22, 443]}),
        NexusEvent("exploit", "shell", {"target": "10.10.0.5", "vector": "CVE-2024-1234"}),
        NexusEvent("post", "loot", {"files": ["creds.txt", "tickets.kirbi"]}),
    ]
    idx = 0
    while True:
        yield samples[idx % len(samples)]
        idx += 1
        await asyncio.sleep(delay)


@contextlib.asynccontextmanager
async def nexus_feed(url: Optional[str] = None, mock: bool = False):
    """Context manager retournant un async generator."""

    if mock:
        stream = mock_event_stream()
    else:
        stream = event_stream(url or DEFAULT_WS_URL)
    try:
        yield stream
    finally:
        if hasattr(stream, "aclose"):
            await stream.aclose()  # type: ignore[attr-defined]




