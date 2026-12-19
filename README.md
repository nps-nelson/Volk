# 🎵 LyricAI Studio (Volk)

Studio d'écriture de chansons propulsé par l'IA et conçu pour générer des prompts parfaits, prêts à être utilisés dans **Suno**, **Udio** ou tout autre générateur de musique.

🌐 **Site en ligne :** [https://nps-nelson.github.io/Volk/](https://nps-nelson.github.io/Volk/)

---

## ⚙️ Configuration Rapide (Token Gemini)

Pour utiliser **LyricAI Studio**, chaque utilisateur doit renseigner sa propre clé API Google Gemini :

1. Rendez-vous sur [Google AI Studio](https://aistudio.google.com/) pour générer gratuitement votre clé API Gemini.
2. Ouvrez [LyricAI Studio en ligne](https://nps-nelson.github.io/Volk/).
3. Cliquez sur l'icône **Paramètres (engrenage)** en haut à droite.
4. Collez votre **Clé API Gemini** dans le champ dédié.
5. Sélectionnez votre modèle préféré parmi la liste mise à jour (ex: *Gemini 4 Hydrogen*, *Gemini Helium*, *Gemini Flash Latest*, etc.).
6. Vos paramètres sont sauvegardés automatiquement et en toute sécurité dans le stockage local (`localStorage`) de votre navigateur.

---

## ✨ Fonctionnalités Principales

- **Format Suno / Udio en 4 Blocs Stricts** :
  - `[BLOC 1 : TITRE]` : Nom de la chanson.
  - `[BLOC 2 : STYLE]` : Genre, voix, tempo, instruments, production (en anglais).
  - `[BLOC 3 : EXCLUDE]` : Mots-clés indésirables (3 à 8 mots).
  - `[BLOC 4 : LYRICS]` : Paroles structurées avec balises de section et indications de jeu.
- **Interface Immersive** : Disque vinyle rotatif animé et égaliseur audio interactif.
- **Bibliothèque & Historique Local** : Sauvegarde automatique de chaque création. Accédez à vos anciennes chansons via le menu latéral (3 barres ☰) et supprimez-les en toute sécurité avec demande de confirmation.
- **Affinage en direct** : Demandez à l'IA d'ajuster ou d'améliorer les paroles directement depuis l'interface.

---

## 📂 Structure du Dépôt

- `index.html` : Application web complète (LyricAI Studio) hébergée et consultable en direct via GitHub Pages.
- `/app` : Code source de l'application Android WebView.
