---
slug: "ps5-savesync"
title: "PS5 SaveSync 0.9.1: i salvataggi viaggiano tra PS5 e Switch 2"
description: "Un NRO sincronizza i progressi dei giochi compatibili in entrambe le direzioni, con backup e conversione."
date: "2026-12-11"
category: homebrew
featured: false
projects: ["ps5-savesync"]
sources: ["https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync","https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/releases/tag/v0.9.1"]
cover: "images/covers/news/ps5-savesync.svg"
coverAlt: "PS5 SaveSync 0.9.1 — Salvataggi tra console"
---

PS5 SaveSync debutta con la release v0.9.1 dell'11 dicembre 2026, disponibile come NRO per Switch 2. Il progetto permette di trasferire i progressi dello stesso gioco tra PS5 e Switch 2 in entrambe le direzioni, convertendo i formati compatibili.

## Come funziona

La PS5 deve eseguire Garlic SaveMgr 2.0 o superiore su un firmware compatibile; Switch 2 richiede kaiHEN (20261117b o successivo consigliato). Le console devono essere sulla stessa rete locale e il gioco chiuso su entrambe. Il tool converte le intestazioni GVAS dei salvataggi Unreal Engine e può unire campi JSON; prima di scrivere crea un backup integrale ripristinabile.

## Compatibilità reale

L'autore dichiara test bidirezionali riusciti su Stellar Blade. PRAGMATA non è supportato: il contenitore Switch 2 è cifrato e il programma rifiuta la scrittura. Non è un convertitore universale e non sono disponibili test indipendenti. Conservare sempre una copia separata dei progressi; l'uso di homebrew comporta rischi per console e account.

[Release v0.9.1](https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/releases/tag/v0.9.1).
