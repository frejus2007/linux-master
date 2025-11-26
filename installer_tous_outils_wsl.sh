#!/bin/bash

# Script d'installation automatique de tous les outils pour Helix Nexus
# À exécuter dans WSL

echo "=========================================="
echo "  Installation de tous les outils"
echo "  Helix Nexus - Mode Reel"
echo "=========================================="
echo

# Vérifier que nous sommes dans WSL
if [ ! -f /proc/version ] || ! grep -qi microsoft /proc/version; then
    echo "[ATTENTION] Ce script est concu pour WSL"
    echo "Continuer quand meme ? (o/n)"
    read -r response
    if [[ ! "$response" =~ ^[Oo]$ ]]; then
        exit 1
    fi
fi

# Mettre à jour les paquets
echo "[1/6] Mise a jour des paquets..."
sudo apt update
sudo apt upgrade -y

# Nmap
echo
echo "[2/6] Installation de Nmap..."
if command -v nmap &> /dev/null; then
    echo "  Nmap deja installe"
    nmap --version | head -1
else
    sudo apt install -y nmap
    nmap --version | head -1
fi

# Hydra
echo
echo "[3/6] Installation de Hydra..."
if command -v hydra &> /dev/null; then
    echo "  Hydra deja installe"
    hydra -h 2>&1 | head -1
else
    sudo apt install -y hydra
    hydra -h 2>&1 | head -1
fi

# SQLMap
echo
echo "[4/6] Installation de SQLMap..."
if command -v sqlmap &> /dev/null; then
    echo "  SQLMap deja installe"
    sqlmap --version | head -1
else
    sudo apt install -y sqlmap
    sqlmap --version | head -1
fi

# Metasploit
echo
echo "[5/6] Installation de Metasploit Framework..."
if command -v msfconsole &> /dev/null; then
    echo "  Metasploit deja installe"
    msfconsole --version | head -1
else
    sudo apt install -y metasploit-framework
    sudo msfdb init
    msfconsole --version | head -1
fi

# RockYou Wordlist
echo
echo "[6/6] Telechargement de RockYou wordlist..."
WORDLIST_PATH="/usr/share/wordlists/rockyou.txt"
if [ -f "$WORDLIST_PATH" ]; then
    echo "  RockYou deja present"
    ls -lh "$WORDLIST_PATH"
else
    sudo mkdir -p /usr/share/wordlists
    cd /usr/share/wordlists || exit
    echo "  Telechargement en cours..."
    sudo wget -q --show-progress https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt
    if [ -f rockyou.txt ]; then
        echo "  RockYou telecharge avec succes"
        ls -lh rockyou.txt
    else
        echo "  [ERREUR] Echec du telechargement de RockYou"
    fi
fi

# Résumé
echo
echo "=========================================="
echo "  Installation terminee !"
echo "=========================================="
echo
echo "Verification des outils installes :"
echo

echo "[Nmap]"
nmap --version 2>&1 | head -1 || echo "  ERREUR"

echo "[Hydra]"
hydra -h 2>&1 | head -1 || echo "  ERREUR"

echo "[SQLMap]"
sqlmap --version 2>&1 | head -1 || echo "  ERREUR"

echo "[Metasploit]"
msfconsole --version 2>&1 | head -1 || echo "  ERREUR"

echo "[RockYou]"
if [ -f "$WORDLIST_PATH" ]; then
    ls -lh "$WORDLIST_PATH"
else
    echo "  MANQUANT"
fi

echo
echo "=========================================="
echo "  Tous les outils sont installes !"
echo "=========================================="
echo
echo "Prochaine etape : Demarrer Helix Nexus"
echo "  Windows: Double-cliquer sur DEMARRER_HELIX_COMPLET.bat"
echo "  OU manuellement:"
echo "    Terminal 1: cd ui/api && python -m uvicorn main:app --reload --port 8001"
echo "    Terminal 2: cd ui/web && npm run dev"
echo









