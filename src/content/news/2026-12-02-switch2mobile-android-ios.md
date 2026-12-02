---
slug: "switch2mobile-android-ios"
title: "Switch2Mobile: homebrew Switch su Android e iOS"
description: "Prima anteprima APK per un progetto derivato da Eglantine, con emulazione e catalogo di homebrew."
date: "2026-12-02"
category: pc-accessori
featured: false
projects: ["switch2mobile"]
sources: ["https://github.com/omarcosdecastro/Switch2Mobile","https://github.com/omarcosdecastro/Switch2Mobile/releases/tag/v0.1.0-preview.1"]
---

La scena si muove anche fuori dalla console. Switch2Mobile è un fork di Eglantine che punta a eseguire applicazioni homebrew Switch su dispositivi mobili.

La prima anteprima 0.1.0-preview.1 è stata pubblicata il 2 dicembre con un APK Android firmato di debug. Il requisito dichiarato è Android 13 o successivo su dispositivi ARM64. L'app include una libreria di piccoli homebrew, importazione di file NRO e un backend Vulkan.

## 📱 E su iPhone?

Il progetto comprende anche un frontend iOS in sviluppo. L'autore documenta test del codice guest nel simulatore Apple silicon e una build per dispositivi ARM64, ma installazione, rendering e prestazioni su iPhone e iPad reali richiedono ulteriori verifiche.

## Cosa è stato dimostrato?

Quattro test di esecuzione CPU sono dichiarati superati in un emulatore Android e nel simulatore iOS. Non sono ancora dimostrate compatibilità con i giochi commerciali, prestazioni reali, autonomia o qualità audio.

Il nome del progetto non deve trarre in inganno: questa anteprima è centrata sugli homebrew e non dimostra l'emulazione funzionante del catalogo commerciale Switch 2.
