---
slug: "just-cause-2-switch2"
title: "Just Cause 2 su Switch 2: ricompilazione nativa 1.1"
description: "Il progetto di kierandevv traduce il gioco PC GOG in codice nativo: pubblicati strumenti e sorgenti, non il gioco."
date: "2027-01-01"
category: porting
projects: ["just-cause-2-switch2"]
sources: ["https://github.com/kierandevv/Just-Cause-2-Switch-2","https://github.com/kierandevv/Just-Cause-2-Switch-2/releases/tag/v1.1","https://github.com/kierandevv/Just-Cause-2-Switch-2/releases/tag/v1","https://github.com/kierandevv/Just-Cause-2-Switch-2/blob/v1.1/README.md"]
cover: "images/covers/news/just-cause-2-switch2.svg"
coverAlt: "Just Cause 2 su Switch 2: ricompilazione nativa 1.1 — Ricompilazione statica • v1.1"
---

Il progetto di **kierandevv** porta Just Cause 2 su Switch 2 attraverso una ricompilazione statica del codice della versione PC, con traduzione della grafica da Direct3D 10 a Vulkan. Non è un emulatore: il risultato viene compilato a partire dalla propria copia del gioco.

La prima release dei sorgenti risale al **27 dicembre 2026**; la versione 1.1 è stata pubblicata il **28 dicembre**, alle 00:16 UTC. Il progetto è stato individuato e verificato successivamente.

## Prestazioni e comandi

L'autore riferisce circa un'ora di prova sulla propria console, nel mondo aperto e nella prima missione: 60 FPS medi, fino a 2560×1440 in dock e 1920×1080 in portatile. Sono dichiarati audio, salvataggi, giroscopio, modalità mouse e cambio dock durante il gioco. Non sono benchmark indipendenti né una garanzia per tutte le missioni.

## Cosa cambia nella 1.1

- Impostazioni grafiche aggiornate al cambio dock.
- Correzione del salvataggio di paracadute e propulsori DLC.
- Correzione di un possibile blocco legato alla sincronizzazione dei thread.
- Compilazione per console possibile anche da Linux.

Le prove automatizzate riportate dall'autore riguardano Windows, non convalidano l'intero gioco su Switch 2. Sessioni lunghe, missioni successive, vibrazione e sospensione restano da verificare.

## Disponibilità

Occorre possedere Just Cause 2 Complete Edition su GOG; la versione Steam non è supportata. Sono necessari un computer per la compilazione e una console già abilitata all'homebrew. Il firmware esatto non è specificato. La release contiene esclusivamente sorgenti e strumenti: **non è distribuito un NRO pronto**, perché conterrebbe codice del gioco.

[Release 1.1 e note originali](https://github.com/kierandevv/Just-Cause-2-Switch-2/releases/tag/v1.1)
