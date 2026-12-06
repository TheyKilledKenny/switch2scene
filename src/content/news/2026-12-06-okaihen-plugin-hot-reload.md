---
slug: "okaihen-plugin-hot-reload"
title: "okaihen: il fork che sperimenta plugin aggiornabili senza riavvio"
description: "HerXayah sviluppa un host permanente con payload sostituibili, oltre a impostazioni e notifiche di sistema sperimentali."
date: "2026-12-06"
category: jailbreak
featured: true
projects: ["okaihen"]
sources: ["https://github.com/HerXayah/okaihen","https://github.com/HerXayah/okaihen/commit/4d062cf938bda62f8dbb6312d8f6a5a122a78c08","https://github.com/HerXayah/okaihen/commit/da4e3b0ae3b5144873f79804c78bb2d25551cec5","https://github.com/HerXayah/okaihen/blob/main/docs/REPORT-plugin-hot-reload-feasibility.md"]
cover: "images/covers/news/okaihen-plugin-hot-reload.svg"
coverAlt: "okaihen — Plugin senza riavvio"
---

Il fork **okaihen** di HerXayah è tornato attivo tra il 3 e il 5 dicembre con correzioni all'avvio, al caricamento dei programmi e alla gestione dei plugin. La parte più interessante è l'architettura sperimentale documentata dal progetto per modificare il codice di un plugin senza riavviare la console.

## Un plugin, due componenti

In kaiHEN i plugin sono processi predisposti all'avvio. Il fork spiega che ricreare integralmente questi processi a sessione già avviata non è semplice: alcune risorse e sessioni sono disponibili soltanto durante il bootstrap.

La soluzione proposta consiste nel dividere il plugin in un piccolo host permanente e un payload NRO sostituibile. L'host conserva le sessioni e i servizi ricevuti all'avvio, mentre la parte che contiene la logica effettiva può essere scaricata e ricaricata dopo una chiusura controllata. Non si tratta quindi di riavviare l'intero processo, ma di aggiornare il codice al suo interno.

## Impostazioni e notifiche

Il README descrive anche un'applicazione per le impostazioni HEN e un'interfaccia di notifica che utilizza messaggi localizzati già disponibili nel sistema. Non consente di visualizzare arbitrariamente qualunque testo tramite quella coda.

I commit del 4 e 5 dicembre modificano inoltre la gestione dell'avvio dei giochi e il loader dei payload, con correzioni a regressioni. Il progetto è una build di sviluppo dichiaratamente sperimentale: **non risultano release pubbliche taggate né test indipendenti** delle nuove funzioni.

okaihen non è kaiHEN ufficiale, non è un nuovo exploit e non dimostra supporto a firmware aggiuntivi. I sorgenti sono consultabili, ma non vanno confusi con una distribuzione pronta per l'uso quotidiano.
