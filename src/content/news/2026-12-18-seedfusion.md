---
slug: "seedfusion"
title: "SeedFusion: libreria giochi e supporto USB"
description: "Evoluzione di SeedSwap-MTP con interfaccia touch, gestione file e conversione durante il trasferimento."
date: "2026-12-18"
category: loaders
featured: false
projects: ["seedfusion"]
sources: ["https://github.com/yunwo-newbee/SeedFusion","https://github.com/yunwo-newbee/SeedFusion/commit/9e6623b98d8a1efbbd8289ba279924694fb50af9","https://github.com/oopuuu/SeedFusion/commit/a43be853b0c5bc97ca73e76ed6d6e47778367a49"]
cover: "images/covers/news/seedfusion.svg"
coverAlt: "SeedFusion — Gestione libreria e USB"
---

Evoluzione di SeedSwap-MTP con interfaccia touch, gestione file e conversione durante il trasferimento. Il README indica backend allineato a SeedSwap 1.11.0 e una correzione separata per letture exFAT frammentate: da circa 3 a 59 MiB/s nel test dichiarato dall'autore. La modifica dipende da fork specifici di kaiHEN e nx2-flow.

## Requisiti e limiti

Ambiente kaiHEN compatibile e copie personali già decifrate. Nessun test indipendente, rischio perdita dati e ban; non estende il supporto firmware.

[Fonte originale](https://github.com/yunwo-newbee/SeedFusion).

## Aggiornamento del 19 dicembre 2026

Nel [codice della 1.0.3](https://github.com/yunwo-newbee/SeedFusion/commit/9e6623b98d8a1efbbd8289ba279924694fb50af9) arriva il convertitore PC 1.4. Ora può lavorare da solo, senza richiedere la struttura di cartelle di nx2-flow. Il componente integrato passa a un fork di nx2-flow 0.9.0. Lo sviluppatore ha anche rimosso la funzione di sblocco della lingua per regione. La modifica è documentata nei sorgenti, senza una verifica indipendente su console.

## Aggiornamento del 21 dicembre 2026 — Un fork sperimenta la scrittura diretta nella memoria interna

Il fork di oopuuu prova a evitare la necessità di spazio doppio sulla microSD durante i trasferimenti. Nei sorgenti del 21 dicembre i dati possono arrivare da USB, microSD o MTP direttamente alla memoria interna. È un intervento separato dal progetto principale. Mancano prove indipendenti sulla gestione degli errori durante la scrittura e sul recupero dopo un’interruzione.

[Fonte originale](https://github.com/oopuuu/SeedFusion/commit/a43be853b0c5bc97ca73e76ed6d6e47778367a49)
