---
slug: "nx2-flow-wouhliss"
title: "nx2-flow: un fork sperimenta correzioni per moduli e raccolte di giochi"
description: "Le beta 0.9.3 di wouhliss riorganizzano la lettura dei dati e tentano di risolvere arresti del loader. Non sono release ufficiali di Olmectron."
date: "2026-12-30"
category: loaders
projects: ["nx2-flow-wouhliss"]
sources: ["https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.2","https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.3","https://github.com/wouhliss/nx2-flow/commit/89cc09fce49d4392699b882e22f6cf9f3eb64a82","https://github.com/Olmectron/nx2-flow/releases/tag/v0.9.2"]
cover: "images/covers/news/nx2-flow-wouhliss.svg"
coverAlt: "nx2-flow (fork wouhliss) — Fork beta 0.9.3"
---

Il fork di nx2-flow mantenuto da wouhliss ha pubblicato il 30 dicembre due beta con pacchetti e checksum, seguite dal tag beta.3, al momento privo di asset. Non si tratta di un aggiornamento ufficiale di Olmectron.

## Le modifiche

La beta.2, pubblicata alle 12:27 UTC, migliora l'individuazione di aggiornamenti e DLC conservati in cartelle separate e la gestione dei programmi della prima Switch in contenitori NUP. La beta.3, integrata alle 13:42 UTC, interviene sui crash 345-0012 durante il caricamento dinamico dei moduli e sulla scelta dell'aggiornamento corretto per raccolte con più programmi.

## Cosa rimane da verificare

Le due correzioni della beta.3 non sono ancora state provate su console secondo le note nel commit. Super Mario Bros. Wonder in NUP continua a essere indicato come problematico. Non confondere il tag con un pacchetto scaricabile: al controllo la beta.2 dispone di ZIP e checksum, la beta.3 no. La prerelease upstream di riferimento rimane 0.9.2 e la stabile 0.8.2. Usare soltanto copie legittime e conservare backup dei salvataggi.

[Release del fork](https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.2) · [Commit beta.3](https://github.com/wouhliss/nx2-flow/commit/89cc09fce49d4392699b882e22f6cf9f3eb64a82)
