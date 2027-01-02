---
slug: "loader-file-suddivisi-memoria-gpu"
title: "nx2-flow 0.6.6, N Launcher e BreRun: più controllo su memoria e salvataggi"
description: "Novità per i file suddivisi, la memoria grafica e le copie dei salvataggi."
date: "2026-12-04"
category: loaders
featured: true
projects: ["nx2-flow","n-launcher","nx2-brerun","nx2-relink"]
sources: ["https://github.com/Olmectron/nx2-flow/releases/tag/v0.6.5","https://github.com/Olmectron/nx2-flow/releases/tag/v0.6.6","https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.30","https://github.com/byizmysh/nx2-brerun/releases/tag/v0.9.0","https://github.com/Olmectron/nx2-flow/pull/81","https://github.com/Olmectron/nx2-flow/pull/96","https://github.com/Olmectron/nx2-relink/pull/37","https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.37","https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.38","https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.39","https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.43","https://github.com/byizmysh/nx2-brerun/releases/tag/v1.0.1","https://github.com/Olmectron/nx2-relink/releases/tag/v0.1.12","https://github.com/Olmectron/nx2-relink/releases/tag/v0.1.16","https://github.com/Olmectron/nx2-relink/issues/39","https://github.com/Olmectron/nx2-relink/commit/cbfbe0811cc18caee722f5c9ee8672628a4d7b67"]
cover: "images/covers/news/loader-file-suddivisi-memoria-gpu.svg"
coverAlt: "Game loader — Memoria e salvataggi"
---

nx2-flow, N Launcher, NX2 BreRun e nx2-relink sono strumenti non ufficiali per gestire o eseguire le copie personali dei giochi su una console già abilitata all'homebrew (applicazioni non ufficiali). Sono progetti distinti, con requisiti e compatibilità differenti. nx2-flow 0.6.5 introduce strumenti per estrarre, segmentare e ricomporre file, con ripresa dopo interruzione. La prerelease 0.6.6 aggiunge memoria GPU configurabile per gioco (32–512 MB o valore originale). Il supporto USB rimane limitato al rilevamento e a misure di lettura: non permette ancora di avviare giochi da USB.

N Launcher 0.0.30 integra il backend 0.6.4 di nx2-flow, con aggiornamento del modulo standin e recupero dei file orfani. NX2 BreRun 0.9.0 propone salvataggi account su microSD, separati per profilo e slot, con backup pre-avvio. Device saves e cache possono ancora arrivare al donor; il modulo SD diretto è solo a 64 bit.

## Sviluppi non ancora integrati

Le PR #81 e #96 di nx2-flow propongono rispettivamente backup datati dei salvataggi e validazioni delle strutture NUP. La PR #37 di nx2-relink propone una gestione alternativa delle allocazioni. Sono contributi in sviluppo, non garanzie di disponibilità nelle release. Conservate backup indipendenti.

**Aggiornamento del 4 dicembre:** la successiva prerelease 0.7.0 introduce la lettura da USB e PC con un fork kaiHEN aggiornato. Il limite USB descritto sopra riguarda la 0.6.6. Fonte: [release 0.7.0](https://github.com/Olmectron/nx2-flow/releases/tag/v0.7.0).

## Aggiornamento del 7 dicembre: N Launcher 0.0.37–0.0.39

La 0.0.37 introduce la suddivisione dei RomFS da almeno 4 GiB su FAT32 e l'isolamento dei DLC del titolo host. La 0.0.38 integra una correzione della memoria grafica per Hyrule Warriors: Age of Imprisonment, dichiarato funzionante dall'autore con Split Fiction come host. La 0.0.39 corregge l'errore di rilettura dei salvataggi di Kirby Air Riders, con un ciclo avvio–salvataggio–chiusura–riapertura dichiarato riuscito su hardware reale, e la selezione dei donor nativi Switch 2 in LayeredFS.

La release 0.0.39 include ZIP e NRO. Il README indica 19 titoli Switch 2 e 9 Switch 1 funzionanti nelle combinazioni provate, non una compatibilità generale. Per Switch 1 è raccomandato kaiHEN 20261201.1 o successivo; il firmware numerico non è dichiarato. Restano rischi per i salvataggi, soprattutto quando si usa un donor: conservare copie indipendenti. Nessuna verifica hardware indipendente.

## Aggiornamento dell'8 dicembre — N Launcher 0.0.43

La release del 7 dicembre aumenta dinamicamente lo spazio riservato agli adattamenti delle chiamate di sistema dei singoli moduli, evitando il precedente limite fisso. Secondo l'autore, questo consente l'avvio di Elden Ring Tarnished Edition e porta l'elenco delle combinazioni funzionanti a 27 titoli Switch 2 e 15 Switch 1. Si tratta di compatibilità dichiarata, non di test indipendenti né di supporto universale; rimangono i rischi per i salvataggi.

## Aggiornamento del 13 dicembre 2026 — NX2 BreRun 1.0.1

BreRun aggiunge LayeredFS come alternativa al Direct loader per titoli Switch 2 compatibili. Le due modalità mantengono salvataggi separati, con importazione non distruttiva e controlli più rigorosi dei registri di recupero. Migliorano inoltre la diagnostica della memoria e l'integrazione delle scorciatoie IZ2S. La compatibilità dipende dal titolo host e dal gioco; l'autore dichiara supporto alla coppia HEN/RO di nx2-flow 0.7.5. La release del 13 dicembre include NRO e ZIP e richiede IZ2S 0.6.0 o kaiHEN 20261208. Non sono disponibili test indipendenti per tutti i titoli.

[Release 1.0.1 e changelog](https://github.com/byizmysh/nx2-brerun/releases/tag/v1.0.1).

## Integrazione del 2 gennaio 2027 — le versioni di nx2-relink e i loro limiti

nx2-relink è uno strumento che prepara le proprie copie dei giochi per l'esecuzione sulla console. La verifica delle release storiche conferma che la più recente versione stabile indicata da GitHub è la 0.1.12 del 26 novembre, mentre la 0.1.16 del 28 novembre è una pre-release sperimentale, non una nuova pubblicazione di gennaio. Quest'ultima aggiunge una modalità alternativa che usa un gioco già installato come appoggio. Non tutti i giochi possono funzionare e i salvataggi del titolo di appoggio possono essere coinvolti: conservare copie indipendenti e non provare su dati importanti.

### Approfondimento tecnico

La 0.1.12 corregge chiamate a sistema nei programmi con oltre 128 MB di codice e alcuni problemi AudioOut, contenuti aggiuntivi e trasferimento dei file grandi. La 0.1.16 aggiunge LayeredFS sperimentale, richiede kaiHEN 20261128.1 o successivo e microSD exFAT; permessi e memoria dipendono dal titolo host. Il commit del 28 novembre successivo alla pre-release modifica nome, autore, versione e icona mostrati dai programmi LayeredFS: non è una release distinta. La PR #37 rimane aperta, con prova dichiarata su una sola combinazione di titoli e firmware 23.0.1. Anche la segnalazione #39, relativa al crash di Tears of the Kingdom – Switch 2 Edition sulla versione 0.1.16 e firmware 20.0.0, rimane aperta; non è una conferma di supporto a tale firmware. Non risultano prove indipendenti o compatibilità universale.

[Release stabile 0.1.12](https://github.com/Olmectron/nx2-relink/releases/tag/v0.1.12) · [Pre-release 0.1.16](https://github.com/Olmectron/nx2-relink/releases/tag/v0.1.16) · [Segnalazione #39](https://github.com/Olmectron/nx2-relink/issues/39) · [Commit metadati](https://github.com/Olmectron/nx2-relink/commit/cbfbe0811cc18caee722f5c9ee8672628a4d7b67)
