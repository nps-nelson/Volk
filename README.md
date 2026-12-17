# My Job — APK Android

Projet Android natif (WebView) qui embarque ton application `app/src/main/assets/index.html`.
Compilation automatique de l'APK par GitHub Actions.

## Utilisation
1. Crée un dépôt GitHub vide et pousse **le contenu de ce dossier à la racine** :
   ```bash
   git init
   git add -A
   git commit -m "Premier commit"
   git branch -M main
   git remote add origin https://github.com/TON_PSEUDO/TON_DEPOT.git
   git push -u origin main
   ```
2. Onglet **Actions** : la compilation démarre seule (5 à 8 min).
3. APK : onglet **Releases** → `My Job — dernier APK` → `my-job.apk` (ou Artifacts du run).

## Mettre à jour
Modifie `app/src/main/assets/index.html`, puis push : un nouvel APK est généré.

## Notes
- APK signé en debug : installable directement, pas publiable sur le Play Store.
- `.github` est un dossier caché : s'il n'apparaît pas, active l'affichage des fichiers cachés.
