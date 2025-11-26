Overlay appliqué après debootstrap. Tout fichier placé ici est copié tel quel dans le rootfs via `rsync`. Exemple de structure :

```
rootfs-overlay/
  etc/
    motd
  opt/offsec/bin/...
```

Utilisez cet espace pour injecter :
- configurations réseau (proxychains, resolv, nftables),
- scripts d’amorçage (`systemd/system/offsec-agent.service`),
- utilisateurs/clé SSH par défaut (à modifier ensuite).

⚠️ Ne stockez jamais de secrets en clair dans ce dépôt. Préférez des hooks Ansible ou `offsecctl inject-secret`.




