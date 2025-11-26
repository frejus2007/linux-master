@echo off
REM Script de vérification de tous les outils installés

echo ========================================
echo   Verification des outils
echo   Helix Nexus - Mode Reel
echo ========================================
echo.

echo [1/5] Verification de Nmap...
wsl nmap --version >nul 2>&1
if errorlevel 1 (
    echo   [MANQUANT] Nmap n'est pas installe
) else (
    echo   [OK] Nmap installe
    wsl nmap --version 2>&1 | findstr /C:"Nmap version" | head -1
)

echo.
echo [2/5] Verification de Hydra...
wsl hydra -h >nul 2>&1
if errorlevel 1 (
    echo   [MANQUANT] Hydra n'est pas installe
) else (
    echo   [OK] Hydra installe
    wsl hydra -h 2>&1 | findstr /C:"Hydra" | head -1
)

echo.
echo [3/5] Verification de SQLMap...
wsl sqlmap --version >nul 2>&1
if errorlevel 1 (
    echo   [MANQUANT] SQLMap n'est pas installe
) else (
    echo   [OK] SQLMap installe
    wsl sqlmap --version 2>&1 | findstr /C:"sqlmap" | head -1
)

echo.
echo [4/5] Verification de Metasploit...
wsl msfconsole --version >nul 2>&1
if errorlevel 1 (
    echo   [MANQUANT] Metasploit n'est pas installe
) else (
    echo   [OK] Metasploit installe
    wsl msfconsole --version 2>&1 | findstr /C:"Framework" | head -1
)

echo.
echo [5/5] Verification de RockYou wordlist...
wsl test -f /usr/share/wordlists/rockyou.txt >nul 2>&1
if errorlevel 1 (
    echo   [MANQUANT] RockYou wordlist n'est pas presente
) else (
    echo   [OK] RockYou wordlist presente
    wsl ls -lh /usr/share/wordlists/rockyou.txt 2>&1
)

echo.
echo ========================================
echo   Verification terminee !
echo ========================================
echo.
pause









