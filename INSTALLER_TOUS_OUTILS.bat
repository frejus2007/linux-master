@echo off
REM Script d'installation automatique de tous les outils pour Helix Nexus
REM Installation via WSL

echo ========================================
echo   Installation de tous les outils
echo   Helix Nexus - Mode Reel
echo ========================================
echo.

REM Vérifier WSL
wsl --version >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] WSL n'est pas installe
    echo.
    echo Installation de WSL...
    echo [ATTENTION] Ceci necessite des droits administrateur
    echo.
    pause
    wsl --install
    echo.
    echo [INFO] Redemarrez votre ordinateur apres l'installation de WSL
    echo Puis relancez ce script
    pause
    exit /b 1
)

echo [OK] WSL detecte
echo.

REM Copier le script dans WSL et l'exécuter
echo [INFO] Copie du script d'installation dans WSL...
wsl bash -c "cat > /tmp/installer_tous_outils_wsl.sh << 'EOFSCRIPT'
#!/bin/bash

echo \"==========================================\"
echo \"  Installation de tous les outils\"
echo \"  Helix Nexus - Mode Reel\"
echo \"==========================================\"
echo

# Mettre à jour
echo \"[1/6] Mise a jour des paquets...\"
sudo apt update
sudo apt upgrade -y

# Nmap
echo
echo \"[2/6] Installation de Nmap...\"
if command -v nmap ^&> /dev/null; then
    echo \"  Nmap deja installe\"
    nmap --version | head -1
else
    sudo apt install -y nmap
    nmap --version | head -1
fi

# Hydra
echo
echo \"[3/6] Installation de Hydra...\"
if command -v hydra ^&> /dev/null; then
    echo \"  Hydra deja installe\"
    hydra -h 2^>^&1 | head -1
else
    sudo apt install -y hydra
    hydra -h 2^>^&1 | head -1
fi

# SQLMap
echo
echo \"[4/6] Installation de SQLMap...\"
if command -v sqlmap ^&> /dev/null; then
    echo \"  SQLMap deja installe\"
    sqlmap --version | head -1
else
    sudo apt install -y sqlmap
    sqlmap --version | head -1
fi

# Metasploit
echo
echo \"[5/6] Installation de Metasploit Framework...\"
if command -v msfconsole ^&> /dev/null; then
    echo \"  Metasploit deja installe\"
    msfconsole --version | head -1
else
    sudo apt install -y metasploit-framework
    sudo msfdb init
    msfconsole --version | head -1
fi

# RockYou
echo
echo \"[6/6] Telechargement de RockYou wordlist...\"
WORDLIST_PATH=\"/usr/share/wordlists/rockyou.txt\"
if [ -f \"\$WORDLIST_PATH\" ]; then
    echo \"  RockYou deja present\"
    ls -lh \"\$WORDLIST_PATH\"
else
    sudo mkdir -p /usr/share/wordlists
    cd /usr/share/wordlists || exit
    echo \"  Telechargement en cours...\"
    sudo wget -q --show-progress https://github.com/brannondorsey/naive-hashcat/releases/download/data/rockyou.txt
    if [ -f rockyou.txt ]; then
        echo \"  RockYou telecharge avec succes\"
        ls -lh rockyou.txt
    else
        echo \"  [ERREUR] Echec du telechargement de RockYou\"
    fi
fi

echo
echo \"==========================================\"
echo \"  Installation terminee !\"
echo \"==========================================\"
echo
echo \"Verification des outils installes :\"
echo
nmap --version 2^>^&1 | head -1
hydra -h 2^>^&1 | head -1
sqlmap --version 2^>^&1 | head -1
msfconsole --version 2^>^&1 | head -1
if [ -f \"\$WORDLIST_PATH\" ]; then
    ls -lh \"\$WORDLIST_PATH\"
else
    echo \"RockYou: MANQUANT\"
fi
EOFSCRIPT
chmod +x /tmp/installer_tous_outils_wsl.sh"

echo [INFO] Execution du script d'installation...
echo [ATTENTION] Vous devrez peut-etre entrer votre mot de passe sudo
echo.
wsl bash /tmp/installer_tous_outils_wsl.sh

echo.
echo ========================================
echo   Installation terminee !
echo ========================================
echo.
echo Verification finale...
echo.

echo [Nmap]
wsl nmap --version 2>&1 | findstr /C:"Nmap version"

echo [Hydra]
wsl hydra -h 2>&1 | findstr /C:"Hydra"

echo [SQLMap]
wsl sqlmap --version 2>&1 | findstr /C:"sqlmap"

echo [Metasploit]
wsl msfconsole --version 2>&1 | findstr /C:"Framework"

echo [RockYou]
wsl test -f /usr/share/wordlists/rockyou.txt && echo OK || echo MANQUANT

echo.
echo ========================================
echo   Tous les outils sont installes !
echo ========================================
echo.
echo Prochaine etape : Demarrer Helix Nexus
echo   Double-cliquer sur DEMARRER_HELIX_COMPLET.bat
echo.
pause









