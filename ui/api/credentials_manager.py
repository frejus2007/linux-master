"""
Gestionnaire de credentials pour Helix Nexus
Stocke et gère les credentials récupérés
"""

import json
import hashlib
from typing import Dict, List, Optional
from datetime import datetime
from dataclasses import dataclass, field, asdict
from pathlib import Path


@dataclass
class Credential:
    """Représente un credential récupéré."""
    credential_id: str
    username: str
    password: Optional[str] = None
    hash: Optional[str] = None
    hash_type: Optional[str] = None  # "ntlm", "sha256", "md5", etc.
    domain: Optional[str] = None
    service: Optional[str] = None  # "ssh", "http", "smb", etc.
    target: Optional[str] = None
    source: Optional[str] = None  # "sql_injection", "brute_force", "lsass_dump", etc.
    valid: bool = False
    tested: bool = False
    created_at: datetime = field(default_factory=datetime.now)
    last_used: Optional[datetime] = None
    metadata: Dict = field(default_factory=dict)


class CredentialsManager:
    """Gère les credentials récupérés."""
    
    def __init__(self, storage_path: str = "credentials.json"):
        self.storage_path = Path(storage_path)
        self.credentials: Dict[str, Credential] = {}
        self._load()
    
    def _load(self):
        """Charge les credentials depuis le fichier."""
        if self.storage_path.exists():
            try:
                with open(self.storage_path, 'r') as f:
                    data = json.load(f)
                    for cred_data in data.get("credentials", []):
                        # Convertir les dates
                        if "created_at" in cred_data:
                            cred_data["created_at"] = datetime.fromisoformat(cred_data["created_at"])
                        if "last_used" in cred_data and cred_data["last_used"]:
                            cred_data["last_used"] = datetime.fromisoformat(cred_data["last_used"])
                        cred = Credential(**cred_data)
                        self.credentials[cred.credential_id] = cred
            except Exception as e:
                print(f"Erreur lors du chargement des credentials: {e}")
    
    def _save(self):
        """Sauvegarde les credentials dans le fichier."""
        try:
            data = {
                "credentials": [
                    {
                        **asdict(cred),
                        "created_at": cred.created_at.isoformat(),
                        "last_used": cred.last_used.isoformat() if cred.last_used else None
                    }
                    for cred in self.credentials.values()
                ]
            }
            with open(self.storage_path, 'w') as f:
                json.dump(data, f, indent=2)
        except Exception as e:
            print(f"Erreur lors de la sauvegarde des credentials: {e}")
    
    def add_credential(
        self,
        username: str,
        password: Optional[str] = None,
        hash: Optional[str] = None,
        hash_type: Optional[str] = None,
        domain: Optional[str] = None,
        service: Optional[str] = None,
        target: Optional[str] = None,
        source: Optional[str] = None,
        metadata: Dict = None
    ) -> Credential:
        """Ajoute un nouveau credential."""
        # Générer un ID unique
        cred_id = hashlib.md5(
            f"{username}:{password or hash}:{target or ''}".encode()
        ).hexdigest()[:12]
        
        cred = Credential(
            credential_id=f"cred-{cred_id}",
            username=username,
            password=password,
            hash=hash,
            hash_type=hash_type,
            domain=domain,
            service=service,
            target=target,
            source=source,
            metadata=metadata or {}
        )
        
        self.credentials[cred.credential_id] = cred
        self._save()
        return cred
    
    def get_credential(self, credential_id: str) -> Optional[Credential]:
        """Récupère un credential par ID."""
        return self.credentials.get(credential_id)
    
    def list_credentials(
        self,
        service: Optional[str] = None,
        target: Optional[str] = None,
        valid_only: bool = False
    ) -> List[Credential]:
        """Liste les credentials avec filtres optionnels."""
        creds = list(self.credentials.values())
        
        if service:
            creds = [c for c in creds if c.service == service]
        if target:
            creds = [c for c in creds if c.target == target]
        if valid_only:
            creds = [c for c in creds if c.valid]
        
        return creds
    
    def mark_as_valid(self, credential_id: str):
        """Marque un credential comme valide."""
        cred = self.credentials.get(credential_id)
        if cred:
            cred.valid = True
            cred.tested = True
            cred.last_used = datetime.now()
            self._save()
    
    def mark_as_invalid(self, credential_id: str):
        """Marque un credential comme invalide."""
        cred = self.credentials.get(credential_id)
        if cred:
            cred.valid = False
            cred.tested = True
            self._save()
    
    def delete_credential(self, credential_id: str) -> bool:
        """Supprime un credential."""
        if credential_id in self.credentials:
            del self.credentials[credential_id]
            self._save()
            return True
        return False
    
    def export_credentials(self, format: str = "json") -> str:
        """Exporte les credentials dans un format donné."""
        if format == "json":
            return json.dumps(
                [asdict(cred) for cred in self.credentials.values()],
                indent=2,
                default=str
            )
        elif format == "csv":
            lines = ["username,password,hash,hash_type,domain,service,target,source,valid"]
            for cred in self.credentials.values():
                lines.append(
                    f"{cred.username},{cred.password or ''},{cred.hash or ''},"
                    f"{cred.hash_type or ''},{cred.domain or ''},{cred.service or ''},"
                    f"{cred.target or ''},{cred.source or ''},{cred.valid}"
                )
            return "\n".join(lines)
        else:
            raise ValueError(f"Format {format} non supporté")


# Instance globale
credentials_manager = CredentialsManager()





