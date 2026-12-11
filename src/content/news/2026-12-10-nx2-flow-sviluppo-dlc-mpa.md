---
slug: "nx2-flow-sviluppo-dlc-mpa"
title: "nx2-flow: DLC, giochi multiprogramma e lingua nelle nuove proposte"
description: "Quattro pull request del 10 dicembre puntano a migliorare compatibilità e configurazione del loader. Non sono ancora una release."
date: "2026-12-10"
category: loaders
featured: false
projects: ["nx2-flow"]
sources: ["https://github.com/Olmectron/nx2-flow/pull/123","https://github.com/Olmectron/nx2-flow/pull/122","https://github.com/Olmectron/nx2-flow/pull/120","https://github.com/Olmectron/nx2-flow/pull/117","https://github.com/ggiuliano93/nx2-flow-language/releases/tag/0.7.5","https://github.com/Olmectron/nx2-flow/issues/124","https://github.com/Olmectron/nx2-flow/issues/115#issuecomment-7607620217","https://github.com/Olmectron/nx2-flow/issues/50#issuecomment-7607622487"]
cover: "images/covers/news/nx2-flow-sviluppo-dlc-mpa.svg"
coverAlt: "nx2-flow — Quattro proposte di sviluppo"
---

Quattro contributi aperti il 10 dicembre puntano a estendere nx2-flow oltre la prerelease 0.7.5. Sono proposte ancora aperte, non funzioni disponibili nella release ufficiale.

## DLC e programmi multipli

La [PR #123](https://github.com/Olmectron/nx2-flow/pull/123) propone la gestione dei contenuti aggiuntivi da microSD attraverso LayeredFS e un modulo stand-in aggiornato. Il contributore dichiara test con Donkey Kong Bananza e Red Dead Redemption Switch 2 Edition. La proposta non supporta titoli a 32 bit e l'estrazione dei DLC è limitata al formato NUP. Il firmware del test non è indicato.

La [PR #122](https://github.com/Olmectron/nx2-flow/pull/122) permette il passaggio fra programmi dello stesso titolo, mantenendo i dati del gioco e ripulendo le risorse del programma precedente. Il contributore dichiara test su Switch 2 con firmware 23.0.1 e kaiHEN, entrando e uscendo da Club SEGA in Yakuza 0 Director's Cut v1.15.

## Lingua e memoria

La [PR #120](https://github.com/Olmectron/nx2-flow/pull/120) propone una lingua globale o specifica per gioco. Vale per il game loader, non per LayeredFS, e non aggiunge traduzioni assenti dal titolo. Il test dichiarato è locale.

La [PR #117](https://github.com/Olmectron/nx2-flow/pull/117) aumenta automaticamente la memoria riservata alle sezioni BSS quando necessario, rispettando le impostazioni manuali. L'autore dichiara l'avvio di Super Mario Galaxy 2 v1.4.0 su firmware 23.0.1.

Nessuno di questi contributi dimostra compatibilità con firmware 23.6.0. I test sono dichiarati dai rispettivi autori e non riprodotti indipendentemente. Utilizzare esclusivamente contenuti propri.

**Aggiornamento del 10 dicembre 2026:** il fork nx2-flow-language distribuisce un pacchetto 0.7.5 con selettore lingua. È una release del fork, non dell'upstream. L'autore dichiara test su una sola console; vale soltanto per il game loader e non aggiunge traduzioni mancanti.


## Aggiornamento dell'11 dicembre: attenzione ai metadati dei salvataggi

Una [segnalazione aperta il 10 dicembre](https://github.com/Olmectron/nx2-flow/issues/124) descrive miniature e metadati scritti nella partizione del gioco donatore e persistenti dopo il riavvio. La configurazione riportata è nx2-flow 0.3.2 con kaiHEN 20261201.1 e uno stand-in proveniente da un fork. Non è una prova che la versione 0.7.5 presenti lo stesso problema, né una perdita di salvataggi accertata. La correzione proposta non risulta integrata. Prima di sperimentare, conservate un backup indipendente dei salvataggi del donatore; non cancellateli per tentare una correzione senza aver verificato il backup.

## Aggiornamento dell'11 dicembre: Cyberpunk 2077 e cache

Lo sviluppatore zakthompson ha pubblicato una modifica sperimentale allo stand-in del fork itsPLK. Nel suo test Cyberpunk 2077 si chiudeva dopo la selezione dell'utente perché il titolo ospitante non prevedeva lo spazio cache richiesto (errore 2002-6069). La modifica gestisce la cache sulla microSD e, secondo l'autore, permette di proseguire nel gioco. L'identificazione di una delle richieste IPC resta da confermare. Non risolve BCAT o storage temporaneo, non è una release ufficiale e non è stata verificata indipendentemente. Il firmware del singolo test non è indicato.

[Discussione e diff originale](https://github.com/Olmectron/nx2-flow/issues/115#issuecomment-7607620217).
