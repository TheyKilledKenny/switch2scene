---
slug: "nx2-flow-salvataggi-microsd"
title: "nx2-flow e nx2-layered: i salvataggi arrivano direttamente sulla microSD"
description: "I nuovi aggiornamenti riducono la necessità di scambiare i salvataggi dei giochi ospitanti, anche per titoli nativi Switch 2."
date: "2026-12-02"
category: loaders
featured: true
projects: ["nx2-flow","nx2-layered","kaivesper","kaihen"]
sources: ["https://github.com/Olmectron/nx2-flow/releases/tag/v0.6.4","https://github.com/Olmectron/nx2-layered/releases/tag/v0.3.0","https://github.com/Olmectron/nx2-layered/releases/tag/v0.3.3","https://github.com/Sank-kab/KaiVesper/releases/tag/v0.5.1-beta","https://github.com/ouncebrew/kaihen/pull/47"]
---

## 💾 Il donor non deve più prestare i suoi salvataggi

Fino alle versioni precedenti, i launcher LayeredFS dovevano spesso mettere da parte i salvataggi del titolo ospitante e sostituirli temporaneamente con quelli del gioco avviato. È una delle operazioni più delicate dell'intero sistema.

Con nx2-flow 0.6.4 e nx2-layered 0.3.3, pubblicati il 2 dicembre, i salvataggi per account possono essere letti e scritti direttamente nella cartella del gioco sulla microSD, anche per i titoli nativi Switch 2 e le Switch 2 Edition compatibili. Il nuovo modulo service stand-in è abilitato di default nei giochi a 64 bit. L'autore riferisce test su più titoli nativi.

## I limiti da conoscere

Il modulo non funziona nei giochi a 32 bit e non separa tutti i tipi di salvataggio: quelli di dispositivo, cache e dati scaricati possono restare legati al donor. Se il modulo viene disabilitato, torna il precedente scambio dei salvataggi. Inoltre, una scrittura interrotta sulla microSD può lasciare dati incompleti: i backup restano indispensabili.

Le build precedenti 0.5.0–0.6.1 di nx2-flow e 0.2.0–0.3.0 di nx2-layered avevano un problema all'avvio dei giochi nativi dovuto al modulo. Le nuove release correggono quel problema. Le modalità LayeredFS avanzate richiedono ancora una build HEN modificata compatibile con kaiHEN 20261201 o successivo.

## Anche KaiVesper migliora la gestione dei salvataggi

La 0.5.1 beta corregge errori I/O durante il ripristino di contenitori grandi e con molti file, oltre al ritorno alla modalità Stock quando Auto Save-Swap è disattivato.

Sul fronte kaiHEN, la PR #47 propone ulteriori correzioni dell'apertura di hbmenu da giochi Switch 1 e Switch 2 Edition. È ancora aperta: non è una nuova release ufficiale.
