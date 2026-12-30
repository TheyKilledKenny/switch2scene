---
slug: "sw2-notify-lib"
title: "sw2-notify-lib: notifiche personalizzate per gli homebrew Switch 2"
description: "La libreria C per NRO e plugin kaiHEN mostra avvisi sulla HOME o sopra un gioco; la versione 0.2.0 aggiunge testo in grassetto e corsivo."
date: "2026-12-30"
category: homebrew
projects: ["sw2-notify-lib"]
sources: ["https://github.com/ItsNerisma/sw2-notify-lib","https://github.com/ItsNerisma/sw2-notify-lib/releases/tag/v0.2.0","https://github.com/ItsNerisma/sw2-notify-lib/commit/4fe5476f520fb504411766c1199d631935687b1d"]
cover: "images/covers/news/sw2-notify-lib.svg"
coverAlt: "Notifiche homebrew — sw2-notify-lib 0.2.0"
---

Gli sviluppatori di homebrew possono ora usare sw2-notify-lib di ItsNerisma per mostrare notifiche di completamento, errori o barre di avanzamento senza lasciare la HOME o il gioco. La libreria C è destinata ai plugin kaiHEN e alle applicazioni NRO, non è un gestore generale di notifiche da installare separatamente.

## Una demo già disponibile

La versione 0.2.0, pubblicata il 29 dicembre alle 10:27 UTC, aggiunge il testo in grassetto e corsivo e include una demo NRO per esplorare le opzioni. Posizione, durata, icona e colori sono configurabili. Le notifiche sono gestite in memoria, salvo quando Ultrahand è attivo: in quel caso la libreria gli delega la visualizzazione attraverso piccoli file sulla microSD, con uno stile più semplice. La documentazione indica un massimo di sei notifiche contemporanee per ciascun homebrew.

## Compatibilità

L'autore dichiara test solo sul firmware 23.0.1; la pila di notifiche e le animazioni sopra un gioco non sono ancora state provate. Le animazioni di un NRO possono scendere sotto 60 FPS. Per integrare la libreria occorrono devkitPro, libounce e libkaihen dal ramo main. La release contiene il file sw2-notify-showcase.nro con digest SHA-256 nei metadati GitHub; non abbiamo scaricato o collaudato il binario.

[Repository](https://github.com/ItsNerisma/sw2-notify-lib) · [Release 0.2.0 e demo](https://github.com/ItsNerisma/sw2-notify-lib/releases/tag/v0.2.0) · [Precisazione sul funzionamento in RAM](https://github.com/ItsNerisma/sw2-notify-lib/commit/4fe5476f520fb504411766c1199d631935687b1d)
