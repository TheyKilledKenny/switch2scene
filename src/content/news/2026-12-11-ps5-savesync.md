---
slug: "ps5-savesync"
title: "PS5 SaveSync 0.9.1: i salvataggi viaggiano tra PS5 e Switch 2"
description: "Un NRO sincronizza i progressi dei giochi compatibili in entrambe le direzioni, con backup e conversione."
date: "2026-12-11"
category: homebrew
featured: false
projects: ["ps5-savesync"]
sources: ["https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync","https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/releases/tag/v0.9.1","https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/commit/013b28a637e8e7721cc33b5cc14c502f47e4482d","https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/commit/f412ed8d008c358b36aacc3016865aa7e30d57db","https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/commit/0d8bc6c88d4eec6948e5cba99415a90e81baa885"]
cover: "images/covers/news/ps5-savesync.svg"
coverAlt: "PS5 SaveSync 0.9.1 — Salvataggi tra console"
---

PS5 SaveSync debutta con la release v0.9.1 dell'11 dicembre 2026, disponibile come NRO per Switch 2. Il progetto permette di trasferire i progressi dello stesso gioco tra PS5 e Switch 2 in entrambe le direzioni, convertendo i formati compatibili.

## Come funziona

La PS5 deve eseguire Garlic SaveMgr 2.0 o superiore su un firmware compatibile; Switch 2 richiede kaiHEN (20261117b o successivo consigliato). Le console devono essere sulla stessa rete locale e il gioco chiuso su entrambe. Il tool converte le intestazioni GVAS dei salvataggi Unreal Engine e può unire campi JSON; prima di scrivere crea un backup integrale ripristinabile.

## Compatibilità reale

L'autore dichiara test bidirezionali riusciti su Stellar Blade. PRAGMATA non è supportato: il contenitore Switch 2 è cifrato e il programma rifiuta la scrittura. Non è un convertitore universale e non sono disponibili test indipendenti. Conservare sempre una copia separata dei progressi; l'uso di homebrew comporta rischi per console e account.

[Release v0.9.1](https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/releases/tag/v0.9.1).

## Aggiornamento del 12 dicembre — Resident Evil Requiem

La documentazione aggiornata del progetto segnala che anche Resident Evil Requiem (RE9) usa su Switch 2 un contenitore DSSS con dati cifrati, mentre il corrispondente salvataggio PS5 è in chiaro. Il limite già osservato in PRAGMATA si ripete quindi in un secondo gioco RE Engine. SaveSync riconosce questi contenitori e rifiuta la scrittura: non è stata annunciata una soluzione né una nuova release. [Documentazione del commit](https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/commit/013b28a637e8e7721cc33b5cc14c502f47e4482d).

## Aggiornamento del 13 dicembre 2026

L'autore documenta ulteriori test con MandarinJuice 1.4.1 e ree-save-editor: entrambi non riescono a interpretare i campioni Switch 2 di PRAGMATA e Resident Evil Requiem. Rimane il blocco preventivo della scrittura; nessuna nuova soluzione o release.

[Dettagli](https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/commit/f412ed8d008c358b36aacc3016865aa7e30d57db).

## Aggiornamento del 21 dicembre 2026 — The Adventures of Elliot supera una prova su hardware

Il 21 dicembre il progetto ha spostato The Adventures of Elliot tra i profili verificati. Un utente ha confermato il trasferimento della coppia di file di salvataggio fra PS5 e Switch 2 per le edizioni provate. Il test riguarda quel profilo specifico. È prudente conservare una copia dei progressi di entrambe le console.

[Fonte originale](https://github.com/xiangpenpendexiaoye/nx2-ps5-save-sync/commit/0d8bc6c88d4eec6948e5cba99415a90e81baa885)
