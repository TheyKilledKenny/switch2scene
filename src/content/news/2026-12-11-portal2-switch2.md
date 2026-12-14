---
slug: "portal2-switch2"
title: "Portal 2 su Switch 2: arriva la prima release della ricompilazione"
description: "La v0.1.0 permette di generare un NRO da una copia Steam del gioco, con co-op locale e rumble dichiarati."
date: "2026-12-11"
category: porting
featured: false
projects: ["portal2-switch2"]
sources: ["https://github.com/pirobut/portal2-switch2","https://github.com/pirobut/portal2-switch2/releases/tag/v0.1.0","https://github.com/kanapitsas/source-recomp","https://github.com/OverkillLabs3/halflife-switch2","https://github.com/pirobut/portal2-switch2/commit/f5a1451a99437047c200c8ebed0c6ce47d2f51a6"]
cover: "images/covers/news/portal2-switch2.svg"
coverAlt: "Portal 2 su Switch 2 — Prima release v0.1.0"
---

Portal 2 entra nella scena homebrew di Switch 2 con la prima release pubblica del progetto di pirobut, **v0.1.0**, pubblicata l'11 dicembre 2026. Si tratta di una ricompilazione statica basata sul lavoro di source-recomp e Half-Life Switch 2, non di streaming.

## Cosa offre

La release dichiara co-op locale a schermo condiviso con due controller, vibrazione, menu preliminare in sei lingue, regolazione della risoluzione e del limite FPS, precompilazione degli shader e opzioni di boost della CPU. La rete è disabilitata. Non sono disponibili misure indipendenti delle prestazioni su console.

## Come si ottiene il gioco

L'installer Python genera localmente `portal2.nro` a partire da una copia Steam posseduta dall'utente e dai binari Linux. La release non contiene il NRO né i file del gioco. Occorrono kaiHEN e gli strumenti di compilazione; il firmware numerico non è specificato. L'autore dichiara di aver testato la procedura di build su macOS, mentre Linux e Windows restano non testati. Il README principale descrive ancora in gran parte il progetto upstream per Apple: le caratteristiche Switch 2 qui riportate provengono dalle note della release specifica.

[Release v0.1.0](https://github.com/pirobut/portal2-switch2/releases/tag/v0.1.0).

## Aggiornamento del 14 dicembre 2026 — Installer più semplice

Il commit del 13 dicembre integra nel repository il kit SD: font, configurazione env.txt e argomenti di avvio vengono copiati dall'installer senza scaricare un archivio ZIP separato. È un miglioramento della preparazione dei file, non una nuova release o una prova di maggiore compatibilità.

[Commit originale](https://github.com/pirobut/portal2-switch2/commit/f5a1451a99437047c200c8ebed0c6ce47d2f51a6).
