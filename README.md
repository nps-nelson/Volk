# Volk — LyricAI Studio

Bienvenue sur le dépôt officiel de **Volk**, un outil web et mobile moderne de génération de chansons assistée par IA, spécialement optimisé pour produire des structures prêtes pour **Suno** et **Udio**.

🌐 **Site Web en ligne (GitHub Pages)** : [https://nps-nelson.github.io/Volk/](https://nps-nelson.github.io/Volk/)

---

## 🎵 Fonctionnalités de LyricAI Studio

- **Génération IA sur mesure** : Basé sur les derniers modèles Gemini (Gemini 4 Hydrogen, Gemini Helium, Gemini Flash, etc.).
- **Format 4 Blocs Stricts Suno Ready** :
  1. `[BLOC 1 : TITRE]`
  2. `[BLOC 2 : STYLE]` (Genre, voix, tempo, instruments, production)
  3. `[BLOC 3 : EXCLUDE]` (Mots-clés à éviter)
  4. `[BLOC 4 : LYRICS]` (Paroles structurées avec balises en anglais et arc d'énergie)
- **Interface Design & Animations** : Disque vinyle rotatif interactif, égaliseur audio animé, mode sombre élégant.
- **Historique Local & Bibliothèque** : Enregistrement automatique de chaque chanson générée, avec affichage par titre exact, rechargement instantané et confirmation de suppression.
- **Paramètres sécurisés** : Saisie et stockage local de votre clé API Gemini et sélection dynamique des modèles.

---

## 📁 Structure du Projet

- `index.html` : L'application web complète **LyricAI Studio** (servie par GitHub Pages à la racine).
- `app/` : Application Android WebView native intégrant l'interface pour compilation APK via GitHub Actions.
- `.github/workflows/` : Pipeline CI/CD pour la génération automatique de l'APK Android.

---

## 🚀 Utilisation

1. Rendez-vous sur [https://nps-nelson.github.io/Volk/](https://nps-nelson.github.io/Volk/)
2. Ouvrez les **Paramètres** (icône d'engrenage) pour y entrer votre clé API Gemini et choisir votre modèle.
3. Saisissez votre idée de chanson dans le champ unique.
4. Laissez l'IA générer les 4 blocs parfaits, prêts à être copiés dans votre générateur de musique !
