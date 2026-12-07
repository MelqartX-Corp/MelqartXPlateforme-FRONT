# MelqartX — Frontend (MelqartX-Corp/MelqartXPlateforme-FRONT)

Angular 19 (standalone components, Tailwind). Backend : dépôt MelqartX-Corp/MelqartXPlateforme
(dossier local PCB_CUBEIT-main) — voir son CLAUDE.md pour l'architecture et les rôles.

- Prod : https://melqartx.com (site vitrine + plateforme). www et app.melqartx.com redirigent.
- API : environment.production.ts → https://api.melqartx.com ; local : environment.ts → http://localhost:8081.
- Page d'accueil : route '' → pages/features-showcase ; /features redirige vers /.
- Coordonnées de contact : features-showcase.component.ts (contactInfo).
- Clé Google Maps : placeholder VOTRE_CLE_API_GOOGLE_MAPS, injectée au build par le workflow
  (variable GitHub GOOGLE_MAPS_API_KEY). Ne jamais commiter la vraie clé.
- Devis instantané désactivé : features.instantQuote = false.
- Page login : cartes de stats masquées (showStats = false dans login.component.ts).

## Déploiement
Workflow manuel `.github/workflows/deploy-felcloud.yml` (Run workflow, confirmation "deploy") :
npm ci → ng build --configuration production → rsync vers /var/www/melqartx-app sur la VM
197.5.133.23 (Nginx sert les fichiers). Secrets dans l'environnement GitHub "prod".

## Règles
- `npm start` en local (http://localhost:4200), `npx ng build` pour vérifier.
- Ajouter des fichiers précis au commit ; aucun secret dans le code.
