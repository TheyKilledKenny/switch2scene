---
slug: "drako3d-api-grafica-switch2"
title: "Drako3D: l’API grafica open source pensata per la GPU di Nintendo Switch 2"
description: "Una libreria di basso livello nata da deko3d che può aprire nuove possibilità a emulatori, porting e homebrew."
date: "2026-12-01"
category: homebrew
featured: false
projects: ["drako3d"]
sources: ["https://github.com/ouncebrew/drako3d", "https://github.com/ouncebrew/drako3d/releases/tag/0.5.0", "https://github.com/ouncebrew/drako3d/releases/tag/0.5.1", "https://github.com/ouncebrew/drakotools", "https://github.com/ouncebrew/uam2"]
---

C'è una tecnologia di cui si sente parlare sempre più spesso nei porting e negli emulatori di Switch 2: Drako3D. Vale la pena capire perché.

La prima release pubblica 0.5.0 risale al 24 novembre. Lo sviluppatore PalindromicBreadLoaf, nell'ecosistema ouncebrew, ha realizzato una libreria grafica di basso livello derivata da deko3d e adattata alla GPU NVIDIA del Tegra T239.

## ⚡ Perché non utilizzare semplicemente Vulkan?

Drako3D non è un nuovo emulatore e non è un clone dell'API proprietaria NVN2. Offre agli sviluppatori un'interfaccia nativa open source pensata per controllare direttamente risorse, code di comandi e funzionalità della GPU. Supporta, tra le altre cose, compute shader, geometry e tessellation shader, antialiasing MSAA fino a 8× e compressione colore/profondità.

Il progetto mira a ridurre dimensioni del codice e overhead rispetto a driver generalisti. Questo potrebbe essere particolarmente utile per emulatori e porting che vogliono sfruttare al meglio l'hardware. OpenGL e Vulkan, invece, restano interfacce standard molto utili per facilitare il porting tra piattaforme.

## 🎮 Significa più FPS?

Non automaticamente. Un backend deve essere implementato nell'applicazione e ottimizzato. Non ci sono benchmark indipendenti sufficienti per promettere un miglioramento generale. Drako3D resta in sviluppo; alcuni strumenti shader sono destinati alla compilazione su PC.

Il 30 novembre è stata pubblicata la 0.5.1, che corregge informazioni del pacchetto HPAK e non introduce novità nel codice della libreria. La vera notizia è la disponibilità dell'API, non il semplice numero di versione.
