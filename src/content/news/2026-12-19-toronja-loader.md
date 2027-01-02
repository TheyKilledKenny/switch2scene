---
slug: "toronja-loader"
title: "Toronja chiude: lo sviluppo passa a Toronja Loader"
description: "Olmectron chiude l’emulatore Toronja e concentra lo sviluppo sul successore: 3DS tramite ricompilazione, DS e Game Boy in sviluppo."
date: "2026-12-19"
category: emulatori
projects: ["toronja-loader","toronja"]
sources: ["https://github.com/Olmectron/toronja-loader","https://github.com/Olmectron/toronja-loader/releases/tag/v0.2.1","https://github.com/Olmectron/toronja/commit/d6709f98f2ea377453a1c16a1589d66ad61563f3","https://github.com/Olmectron/toronja-loader/blob/main/README.md"]
cover: "images/covers/news/toronja-loader.svg"
coverAlt: "Toronja Loader — Giochi 3DS senza passare dal PC"
---

Il 2 gennaio 2027 Olmectron ha annunciato la fine dello sviluppo di **Toronja**, l'emulatore Nintendo 3DS per Switch e Switch 2. Non riceverà più aggiornamenti, correzioni o supporto: il progetto indicato come successore è **Toronja Loader**.

Toronja Loader è un programma homebrew per utilizzare copie personali dei giochi delle vecchie console Nintendo. Invece di imitare un intero 3DS, traduce il codice del gioco prima del primo avvio: la preparazione avviene sulla Switch, senza bisogno del PC. Il risultato viene conservato per le partite successive. L'autore dichiara prestazioni superiori al vecchio emulatore, ma non abbiamo misure indipendenti.

La documentazione corrente descrive anche il supporto a Nintendo DS, Game Boy Advance, Game Boy Color e Game Boy, ancora in sviluppo. Non si tratta di un loader per giochi commerciali Switch 2. La release pubblica verificata, **0.2.1 del 18 dicembre 2026**, offre due pacchetti separati per Switch e Switch 2 e documenta i giochi 3DS; non è confermata una release più recente che includa tutte le nuove funzioni.

## Approfondimento tecnico

Il componente 3DS riutilizza il runtime di 3ds-nx (grafica, audio e servizi), con il traduttore eseguito sulla console. Il README distingue questa ricompilazione preventiva dai runtime DS e Game Boy, che traducono il codice durante l'esecuzione. La cartella condivisa con 3ds-nx conserva salvataggi, mod, texture e shader; è disponibile anche l'integrazione con nx2-flow, il gestore della libreria homebrew.

Il progetto dichiara tempi di preparazione dei titoli 3DS da pochi secondi a circa un minuto; alla prima comparsa di un effetto grafico possono esserci scatti per la compilazione degli shader. La documentazione più recente descrive inoltre modalità multiplayer locale, layout degli schermi e risoluzioni interne fino a 9x su Switch 2 per 3DS; questi dati non sono benchmark indipendenti né garanzie per tutti i giochi.

Serve un ambiente homebrew con accesso alla memoria completa; il firmware specifico non è indicato nelle fonti. Utilizzare copie personali e conservare un backup dei salvataggi. Il vecchio emulatore resta consultabile ma non è più mantenuto.

**Aggiornamento del 2 gennaio 2027:** documentato l'annuncio di cessazione di Toronja e distinto il contenuto della release 0.2.1 dalle funzionalità descritte nei sorgenti attuali.
