---
slug: "nx2-flow-wouhliss"
title: "nx2-flow: un fork sperimenta correzioni per moduli e raccolte di giochi"
description: "Le beta 0.9.3 di wouhliss riorganizzano la lettura dei dati e tentano di risolvere arresti del loader. Non sono release ufficiali di Olmectron."
date: "2026-12-30"
category: loaders
projects: ["nx2-flow-wouhliss"]
sources: ["https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.2","https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.3","https://github.com/wouhliss/nx2-flow/commit/89cc09fce49d4392699b882e22f6cf9f3eb64a82","https://github.com/Olmectron/nx2-flow/releases/tag/v0.9.2","https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.4","https://github.com/wouhliss/nx2-flow/commit/6782dc88a522900557e950bf863dedbbf379ecd4","https://github.com/wouhliss/nx2-flow/commit/cd2d18d9ea6a1700a9328498ad968d16ab49a7e0","https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.5","https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.16","https://github.com/wouhliss/nx2-flow/commit/451f91976049d83b8a5da89cb99b4c0508b7e1cb","https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.17","https://github.com/wouhliss/nx2-flow/commit/be301e812b5fe2fbf470087afcc307d773691a3f","https://github.com/wouhliss/nx2-flow/commit/c5db22dda0820034378a446f11f1e3c5bdfa6441"]
cover: "images/covers/news/nx2-flow-wouhliss.svg"
coverAlt: "nx2-flow (fork wouhliss) — Fork beta 0.9.3"
---

Il fork di nx2-flow mantenuto da wouhliss ha pubblicato il 30 dicembre due beta con pacchetti e checksum, seguite dal tag beta.3, al momento privo di asset. Non si tratta di un aggiornamento ufficiale di Olmectron.

## Le modifiche

La beta.2, pubblicata alle 12:27 UTC, migliora l'individuazione di aggiornamenti e DLC conservati in cartelle separate e la gestione dei programmi della prima Switch in contenitori NUP. La beta.3, integrata alle 13:42 UTC, interviene sui crash 345-0012 durante il caricamento dinamico dei moduli e sulla scelta dell'aggiornamento corretto per raccolte con più programmi.

## Cosa rimane da verificare

Le due correzioni della beta.3 non sono ancora state provate su console secondo le note nel commit. Super Mario Bros. Wonder in NUP continua a essere indicato come problematico. Non confondere il tag con un pacchetto scaricabile: al controllo la beta.2 dispone di ZIP e checksum, la beta.3 no. La prerelease upstream di riferimento rimane 0.9.2 e la stabile 0.8.2. Usare soltanto copie legittime e conservare backup dei salvataggi.

[Release del fork](https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.2) · [Commit beta.3](https://github.com/wouhliss/nx2-flow/commit/89cc09fce49d4392699b882e22f6cf9f3eb64a82)

## Aggiornamento del 30 dicembre 2026 — Beta.4: memoria e ripristino delle mod

Alle 20:55 italiane del 30 dicembre il fork di wouhliss ha pubblicato la 0.9.3-beta.4, con due ZIP (Switch 2 e Switch 1) e un file di checksum. Corregge il calcolo della memoria dei programmi Switch 1 in modalità compatibilità e dello spazio heap per i giochi Switch 2. Interviene anche sull'ordinamento degli accessi alla memoria per contrastare rari arresti 2168-0002. Il ripristino LayeredFS conserva i file in conflitto con un suffisso dedicato e la libreria gestisce meglio i nomi non ASCII. Le correzioni derivano dai log di una console, ma l'autore avverte che non sono state tutte provate su hardware. Non è una release dell'upstream Olmectron e non garantisce la compatibilità dei giochi.

[Fonte originale 1](https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.4) · [Fonte originale 2](https://github.com/wouhliss/nx2-flow/commit/6782dc88a522900557e950bf863dedbbf379ecd4)

## Aggiornamento del 30 dicembre 2026 — Beta.5: la libreria recupera le informazioni dai giochi

Il merge della PR 6 del 30 dicembre alle 21:12 italiane porta nei sorgenti la 0.9.3-beta.5. Le cartelle prive di info.txt possono mostrare titolo, editore, versione e icona leggendo i dati di controllo del gioco. Se manca la copertina, il menu usa l'icona e può recuperarla di nuovo dal gioco quando non è in cache. Il merge non prova la disponibilità di un nuovo pacchetto compilato né la compatibilità dei giochi; rimane distinto dall'upstream Olmectron.

[Fonte originale 1](https://github.com/wouhliss/nx2-flow/commit/cd2d18d9ea6a1700a9328498ad968d16ab49a7e0)

## Aggiornamento del 31 dicembre 2026 — Release 0.9.3-beta.5 confermata

La beta.5 è stata pubblicata il 30 dicembre alle 20:14 UTC: la prerelease contiene due ZIP per Switch 2 e Switch 1, oltre a SHA256SUMS. I dati dei giochi e le icone vengono recuperati dai file di controllo quando mancano le informazioni o le copertine. Le note avvertono che diversi fix derivati dai log non sono ancora stati provati su console; non è una release ufficiale Olmectron.

[Release e download](https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.5).

## Aggiornamento del 1° gennaio 2027 — Una correzione per la raccolta Super Mario 3D All-Stars

Il fork di wouhliss ha pubblicato la prerelease 0.9.3-beta.16 il 31 dicembre alle 19:24 italiane, con un pacchetto ZIP. Le modifiche affrontano un crash durante la selezione di un gioco in Super Mario 3D All-Stars. Mario 64 resta escluso dal supporto a causa della necessità del servizio JIT. La correzione riguarda questo fork, non l'upstream di Olmectron. Compatibilità effettiva, firmware preciso e test indipendenti non confermati.

[Fonte 1](https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.16) · [Fonte 2](https://github.com/wouhliss/nx2-flow/commit/451f91976049d83b8a5da89cb99b4c0508b7e1cb)

## Aggiornamento del 1° gennaio 2027 — Beta.17: JIT sperimentale per Super Mario 64

Il 1° gennaio alle 14:48 italiane è stata pubblicata la prerelease 0.9.3-beta.17 del fork di wouhliss. Il loader introduce il supporto sperimentale alla generazione dinamica di codice (JIT) necessaria a Super Mario 64 nella raccolta Super Mario 3D All-Stars. Il gioco torna selezionabile dal menu, ma le note della release precisano che la modifica non è ancora stata provata sulla console. È presente un nuovo test sintetico per PC, non equivalente a una prova in gioco. L'elenco degli asset conferma due ZIP (Switch 2 e Switch 1) e SHA256SUMS; il contenuto non è stato scaricato né collaudato. Per la novità JIT su Switch 2 serve un kaiHEN compatibile; versione minima e firmware esatto non confermati per questa beta. Non è un aggiornamento ufficiale di Olmectron.

[Fonte originale 1](https://github.com/wouhliss/nx2-flow/releases/tag/v0.9.3-beta.17) · [Fonte originale 2](https://github.com/wouhliss/nx2-flow/commit/be301e812b5fe2fbf470087afcc307d773691a3f) · [Fonte originale 3](https://github.com/wouhliss/nx2-flow/commit/c5db22dda0820034378a446f11f1e3c5bdfa6441)
