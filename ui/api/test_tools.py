"""
Script de test pour vérifier que tous les outils sont installés et fonctionnent
"""

import subprocess
import sys
import platform

def test_tool(tool_name, test_command=None):
    """Teste si un outil est installé et fonctionne."""
    print(f"\n🔍 Test de {tool_name}...")
    
    if platform.system() == "Windows":
        # Sur Windows, tester via WSL
        if test_command:
            cmd = ["wsl"] + test_command.split()
        else:
            cmd = ["wsl", "which", tool_name]
    else:
        if test_command:
            cmd = test_command.split()
        else:
            cmd = ["which", tool_name]
    
    try:
        result = subprocess.run(
            cmd,
            capture_output=True,
            timeout=10,
            text=True
        )
        
        if result.returncode == 0:
            print(f"  ✅ {tool_name} est installé et fonctionne")
            if result.stdout:
                print(f"     Version: {result.stdout.strip()[:100]}")
            return True
        else:
            print(f"  ❌ {tool_name} n'est pas installé ou ne fonctionne pas")
            if result.stderr:
                print(f"     Erreur: {result.stderr.strip()[:200]}")
            return False
    except FileNotFoundError:
        print(f"  ❌ WSL n'est pas installé ou non accessible")
        return False
    except subprocess.TimeoutExpired:
        print(f"  ⚠️  {tool_name} a pris trop de temps à répondre")
        return False
    except Exception as e:
        print(f"  ❌ Erreur lors du test: {str(e)}")
        return False


def main():
    """Teste tous les outils nécessaires."""
    print("=" * 60)
    print("🧪 Test des Outils Helix Nexus")
    print("=" * 60)
    
    tools = [
        ("nmap", "nmap --version"),
        ("hydra", "hydra -h"),
        ("sqlmap", "sqlmap --version"),
        ("msfconsole", "msfconsole --version"),
        ("gobuster", "gobuster version"),
        ("nikto", "nikto -Version"),
        ("john", "john"),
    ]
    
    results = {}
    for tool_name, test_cmd in tools:
        results[tool_name] = test_tool(tool_name, test_cmd)
    
    print("\n" + "=" * 60)
    print("📊 Résumé")
    print("=" * 60)
    
    installed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for tool, status in results.items():
        status_icon = "✅" if status else "❌"
        print(f"{status_icon} {tool}")
    
    print(f"\n📈 {installed}/{total} outils installés")
    
    if installed < total:
        print("\n⚠️  Certains outils ne sont pas installés.")
        print("💡 Pour installer tous les outils, exécutez:")
        print("   wsl bash ui/api/install_tous_outils_wsl.sh")
        return 1
    else:
        print("\n✅ Tous les outils sont installés et fonctionnent !")
        return 0


if __name__ == "__main__":
    sys.exit(main())

