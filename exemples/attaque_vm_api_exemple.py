#!/usr/bin/env python3
"""
Exemple d'utilisation de l'API Helix Nexus pour automatiser une attaque sur VM
⚠️ À utiliser UNIQUEMENT dans des environnements de test autorisés
"""

import requests
import json
import time
import websocket
import threading

API_URL = "http://localhost:8000"
WS_URL = "ws://localhost:8000/ws/nexus"

TARGET = "10.10.10.100"
PROFILE_ID = "operator-01"
PASSCODE = "1337"


def login():
    """Authentification auprès de l'API"""
    response = requests.post(
        f"{API_URL}/auth/login",
        json={"profile_id": PROFILE_ID, "passcode": PASSCODE}
    )
    if response.status_code == 200:
        token = response.json()["token"]
        print(f"✅ Authentifié - Token: {token[:20]}...")
        return token
    else:
        print(f"❌ Échec de l'authentification: {response.text}")
        return None


def push_event(orbit, kind, payload):
    """Publier un événement"""
    response = requests.post(
        f"{API_URL}/events",
        json={"orbit": orbit, "kind": kind, "payload": payload}
    )
    return response.status_code == 200


def run_command(command):
    """Exécuter une commande via l'API"""
    response = requests.post(
        f"{API_URL}/command",
        json={"command": command}
    )
    if response.status_code == 200:
        print(f"📝 Commande exécutée: {command}")
        print(f"   Sortie: {response.json()['output']}")
        return response.json()
    return None


def create_plan(scope, objective=None):
    """Créer un plan d'attaque IA"""
    response = requests.post(
        f"{API_URL}/ai/plan",
        json={"scope": scope, "objective": objective}
    )
    if response.status_code == 200:
        plan = response.json()
        print(f"📋 Plan créé: {plan['plan_id']}")
        print(f"   Scope: {plan['scope']}")
        print(f"   Étapes: {len(plan['steps'])}")
        return plan
    return None


def run_plan(plan_id):
    """Exécuter un plan d'attaque"""
    response = requests.post(f"{API_URL}/ai/plans/{plan_id}/run")
    if response.status_code == 200:
        print(f"🚀 Plan {plan_id} lancé")
        return True
    return False


def listen_events():
    """Écouter les événements via WebSocket"""
    def on_message(ws, message):
        data = json.loads(message)
        orbit = data.get("orbit", "unknown")
        kind = data.get("kind", "unknown")
        payload = data.get("payload", {})
        print(f"📡 [{orbit}] {kind}: {json.dumps(payload, indent=2)}")
    
    def on_error(ws, error):
        print(f"❌ Erreur WebSocket: {error}")
    
    def on_close(ws, close_status_code, close_msg):
        print("🔌 WebSocket fermé")
    
    ws = websocket.WebSocketApp(
        WS_URL,
        on_message=on_message,
        on_error=on_error,
        on_close=on_close
    )
    ws.run_forever()


def scenario_attaque_vm():
    """Scénario complet d'attaque sur VM"""
    
    print("=" * 60)
    print("🚀 Scénario d'Attaque sur Machine Virtuelle")
    print("=" * 60)
    print(f"Cible: {TARGET}")
    print()
    
    # Authentification
    token = login()
    if not token:
        return
    
    # Démarrer l'écoute des événements dans un thread séparé
    ws_thread = threading.Thread(target=listen_events, daemon=True)
    ws_thread.start()
    time.sleep(1)
    
    # Phase 1: Reconnaissance
    print("\n[Phase 1] 🔍 Reconnaissance")
    print("-" * 60)
    
    push_event("recon", "scan", {
        "target": TARGET,
        "type": "port_scan",
        "status": "started"
    })
    
    # Simuler un scan de ports
    run_command(f"nmap -sV -sC -p- {TARGET}")
    
    push_event("recon", "scan", {
        "target": TARGET,
        "ports": [22, 80, 443, 3306],
        "services": {
            "22": "ssh",
            "80": "http",
            "443": "https",
            "3306": "mysql"
        },
        "status": "completed"
    })
    
    time.sleep(2)
    
    # Phase 2: Exploitation
    print("\n[Phase 2] 🚀 Exploitation")
    print("-" * 60)
    
    # Créer un plan d'attaque automatique
    plan = create_plan(
        scope=TARGET,
        objective="Obtenir un shell root et maintenir la persistance"
    )
    
    if plan:
        # Lancer le plan
        run_plan(plan["plan_id"])
        
        # Simuler un exploit
        push_event("exploit", "exploit", {
            "module": "msf-002",
            "target": TARGET,
            "status": "running"
        })
        
        time.sleep(3)
        
        push_event("exploit", "session", {
            "session_id": f"sess-{int(time.time())}",
            "target": TARGET,
            "status": "active",
            "user": "www-data"
        })
    
    time.sleep(2)
    
    # Phase 3: Post-Exploitation
    print("\n[Phase 3] 🔐 Post-Exploitation")
    print("-" * 60)
    
    push_event("post", "command", {
        "session_id": f"sess-{int(time.time())}",
        "command": "whoami",
        "output": "www-data"
    })
    
    push_event("post", "privilege", {
        "session_id": f"sess-{int(time.time())}",
        "status": "escalated",
        "user": "root"
    })
    
    push_event("post", "evidence", {
        "type": "credential",
        "source": "/etc/shadow",
        "status": "collected"
    })
    
    time.sleep(2)
    
    # Phase 4: Persistance
    print("\n[Phase 4] 🔒 Persistance")
    print("-" * 60)
    
    push_event("post", "persistence", {
        "type": "cron",
        "target": TARGET,
        "status": "installed"
    })
    
    push_event("post", "persistence", {
        "type": "webshell",
        "target": TARGET,
        "path": "/var/www/html/shell.php",
        "status": "installed"
    })
    
    print("\n✅ Scénario terminé")
    print("📊 Consultez la timeline dans Helix Nexus pour les détails")


if __name__ == "__main__":
    try:
        scenario_attaque_vm()
        # Garder le script actif pour écouter les événements
        print("\n💡 Appuyez sur Ctrl+C pour arrêter l'écoute des événements")
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n\n👋 Arrêt du script")












