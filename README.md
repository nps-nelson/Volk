# ⚡ Volk — Site Web Vitrine & Application Android

![GitHub Build Status](https://github.com/nps-nelson/Volk/actions/workflows/build-apk.yml/badge.svg)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Active-brightgreen?logo=github)
![Android SDK](https://img.shields.io/badge/Android%20SDK-API%2034-blue?logo=android)
![License](https://img.shields.io/badge/License-MIT-orange)

**Volk** est un projet complet combinant un **site web vitrine moderne et responsive** hébergé sur GitHub Pages et une **application Android natif (WebView)** automatisée par CI/CD.

---

## 🌐 Liens Utiles

- 📱 **Site Vitrine (GitHub Pages)** : [https://nps-nelson.github.io/Volk/](https://nps-nelson.github.io/Volk/)
- 📦 **Télécharger le dernier APK Android** : [Page des Releases](https://github.com/nps-nelson/Volk/releases/tag/apk-latest)

---

## ✨ Fonctionnalités

### 🖥️ Site Web Vitrine (`/index.html`)
- **Design Moderne & Clean** : Interface responsive conçue avec Tailwind CSS et typographie *Plus Jakarta Sans*.
- **Dark Mode Élégan** : Palette sombre optimisée pour le confort visuel.
- **Section Téléchargement** : Accès direct à l'application mobile Android.
- **Hébergement Instantané** : Déployé automatiquement sur GitHub Pages.

### 📱 Application Mobile Android (`/app`)
- **Container WebView Performant** : Intégration fluide de l'application web.
- **Support Android 14 (API 34)** : Compatible avec les appareils récents (Android 8.0 / API 26 minimum).
- **CI/CD Automatisé** : Compilation automatique de l'APK signé en debug à chaque push sur la branche `main`.

---

## 📁 Structure du Projet

```text
Volk/
├── .github/
│   └── workflows/
│       └── build-apk.yml     # Pipeline GitHub Actions (Compilation APK & Releases)
├── app/
│   ├── build.gradle          # Configuration Gradle du module Android
│   └── src/
│       └── main/
│           ├── AndroidManifest.xml
│           ├── assets/
│           │   └── index.html # Application web embarquée dans l'APK
│           ├── java/com/myjob/app/
│           │   └── MainActivity.java
│           └── res/          # Icônes, styles et ressources Android
├── index.html                # Site Web Vitrine (racine, GitHub Pages)
├── build.gradle              # Configuration Gradle racine
├── settings.gradle           # Paramètres des modules Gradle
└── README.md                 # Documentation du projet
```

---

## 🚀 Workflow de Déploiement

1. **Publication du Site Web** :
   - Tout changement poussé sur `index.html` à la racine est directement servi par GitHub Pages.
2. **Compilation de l'APK Android** :
   - À chaque `git push` sur `main`, GitHub Actions déclenche le workflow `.github/workflows/build-apk.yml`.
   - L'APK compilé (`my-job.apk`) est publié automatiquement sous la release [`apk-latest`](https://github.com/nps-nelson/Volk/releases/tag/apk-latest) ainsi que dans l'onglet **Actions**.

---

## 🛠️ Développement Local

### Prérequis
- [Java JDK 17](https://www.oracle.com/java/technologies/downloads/#java17)
- [Android Studio](https://developer.android.com/studio) (ou Gradle 8.9)

### Compiler l'APK localement
```bash
# Sur Linux / macOS
./gradlew assembleDebug

# Sur Windows
gradlew.bat assembleDebug
```
L'APK sera généré dans `app/build/outputs/apk/debug/app-debug.apk`.

---

## 📄 Licence

Projet sous licence MIT — Réutilisable et personnalisable librement.
