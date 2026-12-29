---
slug: "cachalote"
title: "Cachalote: GameCube e Wii su Switch 2 con ricompilazione direttamente sulla console"
description: "Il nuovo progetto di Olmectron traduce il codice dei giochi direttamente sulla console prima dell'avvio. La prima release include un pacchetto sperimentale per Switch 2."
date: "2026-12-29"
category: emulatori
featured: true
projects: ["cachalote"]
sources: ["https://github.com/Olmectron/cachalote/releases/tag/v0.1.2","https://github.com/Olmectron/cachalote/blob/15372b1d99ba5f78ff8945cce2736df2e0cf5184/docs/wiki/Switch-2.md","https://github.com/Olmectron/cachalote/blob/15372b1d99ba5f78ff8945cce2736df2e0cf5184/docs/wiki/What-works.md","https://github.com/Olmectron/cachalote"]
cover: "images/covers/news/cachalote.svg"
coverAlt: "Cachalote — GameCube, Wii e Wii U"
---

Olmectron ha pubblicato il 29 dicembre **Cachalote 0.1.2**, con archivi distinti per Switch e Switch 2. Il progetto punta a eseguire giochi GameCube, Wii e, in modo ancora incompleto, Wii U a partire dalle copie personali dei giocatori.

## Non serve ricompilare ogni gioco sul PC

L'approccio dichiarato traduce il codice dei giochi per la CPU della console prima dell'esecuzione, invece di interpretarlo istruzione per istruzione durante la partita. La traduzione avviene sulla console stessa. L'autore dichiara tempi di uno o due secondi per molti giochi e quattro-sei secondi per Wii U: non sono benchmark indipendenti.

## Switch 2: cosa funziona e cosa manca

La documentazione riporta GameCube e Wii come sperimentali su Switch 2, Wii U ancora in sviluppo. In dock a risoluzione 2× l'autore riferisce 60 fps in prove GameCube e Wii, con rallentamenti durante caricamenti ed effetti nuovi. Non è una promessa di compatibilità con tutti i giochi. Mancano save state, texture pack e varie funzioni delle console originali; l'icona HOME è prevista solo su Switch 1.

Per Switch 2 il riferimento dichiarato è firmware **23.0.1 con kaiHEN 20261208.1** e homebrew con memoria completa. Non è un nuovo exploit. La release include un archivio specifico per Switch 2 e checksum; il pacchetto non è stato testato indipendentemente. Conservate copie dei salvataggi e utilizzate esclusivamente dump personali.

[Release 0.1.2](https://github.com/Olmectron/cachalote/releases/tag/v0.1.2) · [Requisiti Switch 2](https://github.com/Olmectron/cachalote/blob/15372b1d99ba5f78ff8945cce2736df2e0cf5184/docs/wiki/Switch-2.md) · [Compatibilità e prestazioni dichiarate](https://github.com/Olmectron/cachalote/blob/15372b1d99ba5f78ff8945cce2736df2e0cf5184/docs/wiki/What-works.md).
