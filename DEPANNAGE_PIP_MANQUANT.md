# 🔧 Dépannage : "No module named pip"

## ❌ Erreur

```
c:\Users\lenovo\Downloads\Telegram Desktop\linux-master\.venv\Scripts\python.exe: No module named pip
```

## ✅ Solution

### Étape 1 : Installer pip dans l'environnement virtuel

**Dans PowerShell** :

```powershell
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"
python -m ensurepip --upgrade
```

**Résultat attendu** :
```
Successfully installed pip-25.2
```

### Étape 2 : Installer les dépendances

```powershell
python -m pip install -r requirements.txt
```

**Résultat attendu** :
```
Successfully installed fastapi-0.121.3 uvicorn-0.38.0 pydantic-2.12.4 ...
```

---

## 🔍 Explication

L'environnement virtuel `.venv` n'avait pas pip installé. La commande `python -m ensurepip --upgrade` installe pip dans l'environnement virtuel actif.

---

## ✅ Vérification

**Vérifier que pip fonctionne** :

```powershell
python -m pip --version
```

**Résultat attendu** : `pip 25.2` ou supérieur

**Vérifier les packages installés** :

```powershell
python -m pip list | Select-String -Pattern "fastapi|uvicorn|pydantic"
```

**Résultat attendu** : Doit afficher les packages installés

---

## 🚀 Prochaine Étape

**Démarrer l'API** :

```powershell
python -m uvicorn main:app --reload --port 8001
```

---

## 📝 Commandes Complètes

```powershell
# 1. Aller dans le dossier API
cd "C:\Users\lenovo\Downloads\Telegram Desktop\linux-master\ui\api"

# 2. Installer pip
python -m ensurepip --upgrade

# 3. Installer les dépendances
python -m pip install -r requirements.txt

# 4. Vérifier
python -m pip list | Select-String -Pattern "fastapi|uvicorn"

# 5. Démarrer l'API
python -m uvicorn main:app --reload --port 8001
```

---

**Problème résolu !** ✅









