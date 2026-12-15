# Révisions IFAS : copie hors ligne

Copie du site de révision aide-soignant (IFAS, Bloc 2), installable sur le téléphone et utilisable sans Internet.

- Site : https://rnkrunkle.github.io/revisions-ifas/
- Version principale (avec les signalements) : https://claude.ai/artifact/2Y8CKp1kNWrkxnSWEnRoFx

## Ce qui change par rapport au site principal

- Tout est gardé sur le téléphone après la première visite (cours, quiz, planches, corps en 3D).
- Le bouton « Signaler » renvoie vers le site principal : cette copie n'envoie rien.
- La progression est enregistrée dans le navigateur, séparément de celle du site principal.
  Pour la transférer, utilise le code de sauvegarde du site.

## Mettre à jour après un nouveau cours

1. Mets d'abord à jour le site principal et ton dossier `Documents\IFAS\Bloc 2\site`.
2. Double-clique sur `outils\publier.cmd` dans ton dossier du dépôt.
3. Attends 1 à 2 minutes, puis ouvre l'appli une fois avec Internet sur le téléphone.

Le script refuse de publier s'il trouve une adresse mail ou un fichier chargé depuis Internet.

## Licences

- three.js (MIT) : `vendor/three/LICENSE`
- Polices Signika et Atkinson Hyperlegible : SIL Open Font License
- Planches d'anatomie : atlas OpenStax Anatomy and Physiology (CC BY 4.0)
- Corps en 3D : BodyParts3D (CC BY-SA 2.1 JP) et données libres MakeHuman
