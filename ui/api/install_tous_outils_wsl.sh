#!/bin/bash
# Installation de tous les outils pour Helix Nexus
# ⚠️ UNIQUEMENT pour environnements de test autorisés

set -e

echo "🔧 Installation des outils pour Helix Nexus..."
echo "⚠️  AVERTISSEMENT: Ces outils sont pour des tests autorisés uniquement"
echo ""

# Mise à jour du système
echo "📦 Mise à jour du système..."
sudo apt update
sudo apt upgrade -y

# Outils de base
echo "🔧 Installation des outils de base..."
sudo apt install -y \
    nmap \
    hydra \
    sqlmap \
    nikto \
    gobuster \
    john \
    hashcat \
    wordlists \
    curl \
    wget \
    git \
    python3 \
    python3-pip \
    golang-go

# Metasploit Framework
echo "🚀 Installation de Metasploit Framework..."
if ! command -v msfconsole &> /dev/null; then
    curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb | sudo bash
    msfdb init
    echo "✅ Metasploit installé"
else
    echo "✅ Metasploit déjà installé"
fi

# Impacket (outils Windows/AD)
echo "🔐 Installation d'Impacket..."
pip3 install --user impacket
echo "✅ Impacket installé"

# BloodHound
echo "🩸 Installation de BloodHound..."
pip3 install --user bloodhound
echo "✅ BloodHound installé"

# CloudEnum
echo "☁️  Installation de CloudEnum..."
if [ ! -d "/opt/cloud_enum" ]; then
    sudo git clone https://github.com/initstring/cloud_enum.git /opt/cloud_enum
    sudo chmod +x /opt/cloud_enum/cloud_enum.py
    sudo ln -sf /opt/cloud_enum/cloud_enum.py /usr/local/bin/cloud_enum
    echo "✅ CloudEnum installé"
else
    echo "✅ CloudEnum déjà installé"
fi

# Subfinder
echo "🔍 Installation de Subfinder..."
if ! command -v subfinder &> /dev/null; then
    go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest
    echo 'export PATH=$PATH:~/go/bin' >> ~/.bashrc
    export PATH=$PATH:~/go/bin
    echo "✅ Subfinder installé"
else
    echo "✅ Subfinder déjà installé"
fi

# Wordlists
echo "📚 Installation des wordlists..."
if [ ! -f /usr/share/wordlists/rockyou.txt ]; then
    sudo wget -q https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt -O /usr/share/wordlists/rockyou.txt
    sudo chmod 644 /usr/share/wordlists/rockyou.txt
    echo "✅ RockYou wordlist installée"
else
    echo "✅ RockYou wordlist déjà présente"
fi

# Vérification des installations
echo ""
echo "🔍 Vérification des installations..."
echo ""

tools=("nmap" "hydra" "sqlmap" "nikto" "gobuster" "john" "msfconsole" "python3")
for tool in "${tools[@]}"; do
    if command -v $tool &> /dev/null; then
        version=$($tool --version 2>/dev/null | head -n 1 || echo "installé")
        echo "✅ $tool: $version"
    else
        echo "❌ $tool: NON INSTALLÉ"
    fi
done

# Vérification Python packages
echo ""
echo "🔍 Vérification des packages Python..."
python3 -c "import impacket; print('✅ impacket installé')" 2>/dev/null || echo "❌ impacket non installé"
python3 -c "import bloodhound; print('✅ bloodhound installé')" 2>/dev/null || echo "❌ bloodhound non installé"

echo ""
echo "✅ Installation terminée !"
echo ""
echo "📝 Notes:"
echo "  - Les outils sont installés et prêts à l'emploi"
echo "  - Utilisez uniquement dans des environnements de test autorisés"
echo "  - Pour utiliser subfinder, vous devrez peut-être redémarrer votre terminal"
echo "  - Ou exécuter: export PATH=\$PATH:~/go/bin"
echo ""





