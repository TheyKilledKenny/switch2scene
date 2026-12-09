---
slug: "bloodborne-ounce"
title: "Bloodborne su Switch 2: arriva la ricompilazione 0.1.0"
description: "Il progetto di cpypwn ricompila il gioco PS4 per ARM e usa un renderer derivato da shadPS4."
date: "2026-12-09"
category: porting
featured: false
projects: ["bloodborne-ounce"]
sources: ["https://github.com/cpypwn/bloodborne-ounce/releases/tag/0.1.0","https://github.com/cpypwn/bloodborne-ounce/blob/main/README.md","https://www.reddit.com/r/switch2hacks/comments/1yfqgfz/i_ported_bloodborne/"]
cover: "images/covers/news/bloodborne-ounce.svg"
coverAlt: "Bloodborne su Switch 2 — Ricompilazione"
---

Yharnam arriva nella scena homebrew di Switch 2: l'8 dicembre 2026 cpypwn ha pubblicato Bloodborne-ounce 0.1.0. La release contiene un builder e un archivio dei sorgenti, non il gioco pronto da avviare. È un progetto non ufficiale.

## Da PS4 ad ARM

Il ricompilatore bbrecomp converte anticipatamente le funzioni x86-64 del gioco in C, poi compilato per ARM. Un interprete gestisce il codice residuo. Il runtime sostituisce le librerie di sistema PS4, mentre il renderer derivato da shadPS4 traduce gli shader GCN per Vulkan tramite OunceVK. Non si tratta quindi di una semplice emulazione integrale della PS4.

## Prestazioni e funzionalità

A 720p, l'autore dichiara 36–51 fps sotto alimentazione, con una media di 42 fps; a batteria riporta 22–25 fps. La compilazione degli shader può causare scatti nelle aree visitate per la prima volta. Questi risultati non sono stati verificati indipendentemente.

La documentazione descrive supporto per The Old Hunters, salvataggi, mod e gioco online tramite il server comunitario The Hunter's Dream. Le modifiche vengono disattivate in modalità online.

## Requisiti e disponibilità

Occorrono una Switch 2 con kaiHEN 20261201.1 o successivo, una propria copia PS4 aggiornata alla 1.09, circa 32 GB per i dati e un computer Mac o Linux (WSL su Windows). Il firmware esatto non è specificato nelle note del progetto. Il builder genera l'app a partire dalla copia personale: non vengono distribuiti i dati del gioco.

La release 0.1.0 è effettivamente presente su GitHub, ma la compatibilità e la stabilità durante un'intera partita restano da verificare.

[Release originale](https://github.com/cpypwn/bloodborne-ounce/releases/tag/0.1.0).
