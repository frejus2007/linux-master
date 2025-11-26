#!/usr/bin/env python3
"""
Script de vérification pour s'assurer que Helix Nexus est prêt pour les vraies attaques
"""

import sys
import subprocess
import importlib.util
from pathlib import Path

def check_tool(tool_name: str, check_command: list = None) -> bool:
    """Vérifie si un outil est installé."""
    if check_command is None:
        check_command = ["which", tool_name]
    
    try:
        result = subprocess.run(
            check_command,
            capture_output=True,
            timeout=5
        )
        if result.returncode == 0:
            path = result.stdout.decode().strip()
            print(f"✅ {tool_name}: {path}")
            return True
        else:
            print(f"❌ {tool_name}: Non trouvé")
            return False
    except Exception as e:
        print(f"⚠️  {tool_name}: Erreur lors de la vérification: {e}")
        return False

def check_python_module(module_name: str) -> bool:
    """Vérifie si un module Python est disponible."""
    try:
        spec = importlib.util.find_spec(module_name)
        if spec is not None:
            print(f"✅ Module Python '{module_name}': Disponible")
            return True
        else:
            print(f"❌ Module Python '{module_name}': Non trouvé")
            return False
    except Exception as e:
        print(f"⚠️  Module Python '{module_name}': Erreur: {e}")
        return False

def check_file(file_path: str) -> bool:
    """Vérifie si un fichier existe."""
    path = Path(file_path)
    if path.exists():
        print(f"✅ Fichier '{file_path}': Existe")
        return True
    else:
        print(f"❌ Fichier '{file_path}': Non trouvé")
        return False

def main():
    print("🔍 Vérification de la préparation de Helix Nexus pour les vraies attaques\n")
    
    all_ok = True
    
    # Vérifier les fichiers Python essentiels
    print("📁 Vérification des fichiers...")
    files_to_check = [
        "main.py",
        "real_exploits.py",
        "real_attacks.py",
        "executors.py",
        "session_manager.py",
        "credentials_manager.py",
        "persistence.py"
    ]
    
    for file in files_to_check:
        if not check_file(file):
            all_ok = False
    
    print("\n🐍 Vérification des modules Python...")
    modules_to_check = [
        "fastapi",
        "uvicorn",
        "pydantic"
    ]
    
    for module in modules_to_check:
        if not check_python_module(module):
            all_ok = False
    
    print("\n🔧 Vérification des outils de sécurité...")
    tools_to_check = [
        ("nmap", ["which", "nmap"]),
        ("hydra", ["which", "hydra"]),
        ("msfconsole", ["which", "msfconsole"]),
        ("sqlmap", ["which", "sqlmap"]),
        ("gobuster", ["which", "gobuster"]),
        ("nikto", ["which", "nikto"]),
        ("john", ["which", "john"]),
    ]
    
    tools_found = 0
    for tool, cmd in tools_to_check:
        if check_tool(tool, cmd):
            tools_found += 1
        else:
            all_ok = False
    
    print("\n📊 Résumé:")
    print(f"  - Fichiers Python: {sum(1 for f in files_to_check if Path(f).exists())}/{len(files_to_check)}")
    print(f"  - Modules Python: {sum(1 for m in modules_to_check if importlib.util.find_spec(m) is not None)}/{len(modules_to_check)}")
    print(f"  - Outils installés: {tools_found}/{len(tools_to_check)}")
    
    if all_ok:
        print("\n✅ Helix Nexus est PRÊT pour les vraies attaques!")
        print("\n📝 Prochaines étapes:")
        print("  1. Démarrer l'API: python -m uvicorn main:app --reload --port 8000")
        print("  2. Démarrer le frontend: cd ../web && npm run dev")
        print("  3. Accéder à http://localhost:5173")
        return 0
    else:
        print("\n⚠️  Helix Nexus n'est pas complètement prêt.")
        print("\n📝 Actions requises:")
        if tools_found < len(tools_to_check):
            print("  - Installer les outils manquants:")
            print("    sudo apt install nmap hydra metasploit-framework sqlmap gobuster nikto john")
            print("    Ou exécuter: ./install_tous_outils_wsl.sh")
        print("  - Installer les dépendances Python:")
        print("    pip install -r requirements.txt")
        return 1

if __name__ == "__main__":
    sys.exit(main())



