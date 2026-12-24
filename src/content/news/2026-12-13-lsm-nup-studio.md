---
slug: "lsm-nup-studio"
title: "LSM NUP Studio: Gestione NUP su Windows"
description: "Applicazione portatile Windows per verificare, estrarre e creare contenitori NUP da dump propri già decifrati."
date: "2026-12-13"
category: pc-accessori
featured: false
projects: ["lsm-nup-studio"]
sources: ["https://github.com/MakerLS/LSM-NUP-Studio", "https://github.com/MakerLS/LSM-NUP-Studio/commit/67468084458f7ad4bf2e7e75395600eff1149893"]
cover: "images/covers/news/lsm-nup-studio.svg"
coverAlt: "LSM NUP Studio: Gestione NUP su Windows"
---

Applicazione portatile Windows per verificare, estrarre e creare contenitori NUP da dump propri già decifrati. Il README indica versione 1.0, supporto RAW, Zstd e LZ4B, verifica SHA-256 e suddivisione FAT32. Produce cartelle per nx2-flow e contenitori per N Launcher. È un progetto distinto dall'omonimo strumento macOS.

## Requisiti

Windows 10/11 a 64 bit, dump propri già decifrati.

## Limiti

Prima versione dichiarata, binari e data release non verificati. Non decifra contenuti; conservare backup, perché rigenera le cartelle di output.

## Fonti

- [Repository e sorgenti](https://github.com/MakerLS/LSM-NUP-Studio)

## Aggiornamento del 24 dicembre 2026 — Il nome del gioco diventa modificabile

Nel codice del 23 dicembre si può correggere il nome del gioco prima di creare il contenitore. Il programma propone LZ4B come scelta iniziale per la compressione. Chi usa una versione precedente potrebbe non vedere ancora queste opzioni.

[Fonte 1](https://github.com/MakerLS/LSM-NUP-Studio/commit/67468084458f7ad4bf2e7e75395600eff1149893)
