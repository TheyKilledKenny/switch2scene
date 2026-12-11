---
slug: "moonlight-nx2"
title: "Moonlight-nx2: streaming nativo su Switch 2"
description: "Client Rust per Sunshine con decodifica hardware AV1 e H.264."
date: "2026-12-11"
category: homebrew
featured: false
projects: ["moonlight-nx2"]
sources: ["https://gitlab.com/Azkali/moonlight-nx2/-/releases/v1.2.3","https://gitlab.com/Azkali/moonlight-nx2/-/tags","https://gitlab.com/Azkali/moonlight-nx2"]
cover: "images/covers/news/moonlight-nx2.svg"
coverAlt: "Moonlight-nx2 — Streaming nativo con Sunshine"
---

Moonlight-nx2 porta lo streaming da Sunshine su Switch 2 tramite un client Rust nativo. A differenza di Moonlight-CivSwitch, è un NRO per kaiHEN e non gira dentro Civilization VII.

## Video e input

La documentazione descrive decodifica hardware AV1 e H.264, controller e touchscreen e modalità fino a 120 Hz. Le note di NPDM Explorer riportano la versione 1.2.3 e miglioramenti alla gestione audio/video. Non sono benchmark indipendenti.

## Aggiornamento dell'11 dicembre: release 1.2.3 verificata

Il repository ufficiale elenca il tag **v1.2.3**, datato **8 dicembre 2026**, e la relativa [pagina di release](https://gitlab.com/Azkali/moonlight-nx2/-/releases/v1.2.3): la versione non è più soltanto un riferimento nelle note di terzi. Il progetto documenta una distribuzione con NRO e pacchetto ZIP, oltre a controlli di build e hash del pacchetto. Non abbiamo effettuato un test del binario su console.

La documentazione ufficiale descrive fino a quattro controller, supporto giroscopio/rumble, tastiera e touch, gamepad virtuale, mouse usando un Joy-Con e collegamento a più PC Sunshine. Le opzioni comprendono 120 Hz in portatile e 4K a 60 fps in dock (quest'ultima con AV1 e host compatibile): sono **funzionalità dichiarate**, non misurazioni indipendenti. La fluidità dipende da rete, codifica del PC e schermo.

## Disponibilità e limiti

Serve una sessione kaiHEN compatibile e un PC con Sunshine. Il firmware numerico supportato dal client non è stato verificato separatamente. La release ufficiale è documentata; compatibilità e prestazioni su diverse console restano da verificare.

[Repository e sorgenti](https://gitlab.com/Azkali/moonlight-nx2).
