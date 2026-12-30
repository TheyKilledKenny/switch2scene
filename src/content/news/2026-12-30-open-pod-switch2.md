---
slug: "open-pod-switch2"
title: "open-pod porta le corse di POD su Switch 2: arriva lo split screen"
description: "Il port di Paskale84 aggiunge nei sorgenti 1.3.4 le gare locali per due giocatori, anche con un Joy-Con a testa."
date: "2026-12-30"
category: porting
projects: ["open-pod-switch2"]
sources: ["https://github.com/Paskale84/port-openpod-switch2","https://github.com/Paskale84/port-openpod-switch2/commit/5775937bd0e86ad794978cc5f1afd6923ce66d54","https://github.com/wberger/open-pod"]
cover: "images/covers/news/open-pod-switch2.svg"
coverAlt: "open-pod — Corse a schermo condiviso"
---

POD, il gioco di corse PC pubblicato da Ubisoft nel 1997, torna in pista grazie alla reimplementazione open-source di Wolfgang Berger e al port per Switch 2 di Paskale84. Il repository contiene patch e script, non i dati del gioco originale.

## Due piloti sulla stessa console

Il 30 dicembre alle 19:49 italiane, il commit della versione 1.3.4 aggiunge la modalità split screen per due giocatori. Il README descrive il supporto ai Pro Controller, alle coppie di Joy-Con e a un singolo Joy-Con per giocatore. La precedente 1.3.3 aveva già esteso la scelta di auto e piste di POD Gold, la vibrazione direzionale e la visuale con lo stick destro.

## Requisiti e limiti

Il port richiede kaiHEN, libounce e una propria copia legittima di POD; il progetto cita POD Gold di GOG come edizione testata. Il README dichiara risoluzioni di 1080p in portatile e 4K in dock, senza antialiasing a 4K. Non ci sono corse in rete. Il firmware minimo e prove indipendenti del multiplayer non risultano documentati. Il codice della 1.3.4 è pubblico; non abbiamo verificato un pacchetto NRO di questa specifica versione.

[Repository e sorgenti](https://github.com/Paskale84/port-openpod-switch2) · [Modifiche della 1.3.4](https://github.com/Paskale84/port-openpod-switch2/commit/5775937bd0e86ad794978cc5f1afd6923ce66d54)
