---
slug: "okaihen-plugin-hot-reload"
title: "okaihen: il fork che sperimenta plugin aggiornabili senza riavvio"
description: "Il fork sperimenta il reload dei plugin, ma il 1 gennaio 2027 rimuove il plugin-host dai sorgenti; compatibilità e distribuzione ancora da verificare."
date: "2026-12-06"
category: jailbreak
featured: true
projects: ["okaihen"]
sources: ["https://github.com/HerXayah/okaihen","https://github.com/HerXayah/okaihen/commit/4d062cf938bda62f8dbb6312d8f6a5a122a78c08","https://github.com/HerXayah/okaihen/commit/da4e3b0ae3b5144873f79804c78bb2d25551cec5","https://github.com/HerXayah/okaihen/blob/main/docs/REPORT-plugin-hot-reload-feasibility.md","https://github.com/HerXayah/okaihen/commit/c2d1788e8e7a9e0a66813276e12606027030f842","https://github.com/HerXayah/okaihen/commit/d9a93e3fbf1db9566ee5f9e7a1b12def1f391938","https://github.com/HerXayah/okaihen/commit/3ffd000e2def423a9f20146547536d8664e0cbc4","https://github.com/HerXayah/okaihen/commit/4ff67b429fdc04f93216bf7f6d8a32a54ba7b6dc","https://github.com/HerXayah/okaihen/commit/5d78cebf182ec1be43acb9c470b5f2377282173e","https://github.com/HerXayah/okaihen/commit/a8c05d6a30841e8eb9d2ea94c37856bd265c5a70"]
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

## Aggiornamento del 9 dicembre — notifiche direttamente nei giochi

I commit dell'8 dicembre aggiungono al fork un pannello di notifiche disegnato tramite l'hook del gioco, una modalità sperimentale per notifiche globali e la persistenza delle impostazioni dell'overlay. L'obiettivo è ridurre le interferenze con i servizi video del sistema quando il menu non è aperto. Non è un port ufficiale di Ultrahand né una nuova release kaiHEN.

Le notifiche, il menu Ultrahand e le notifiche globali sono disattivati per impostazione predefinita: il codice avverte esplicitamente del rischio di crash. Non risultano prove indipendenti, compatibilità firmware aggiuntiva o una release binaria verificata. I [sorgenti del commit](https://github.com/HerXayah/okaihen/commit/c2d1788e8e7a9e0a66813276e12606027030f842) documentano il lavoro in corso.

## Aggiornamento del 18 dicembre 2026

Il fork aggiunge nel codice CodeFS compatibilità con patch IPS per contenuti ZBIC, integrando un decoder e ampliando lo spazio riservato al codice residente. Non è una release ufficiale kaiHEN né una nuova escalation; test su console non accertati.

[Fonte originale](https://github.com/HerXayah/okaihen/commit/3ffd000e2def423a9f20146547536d8664e0cbc4).

## Aggiornamento del 30 dicembre 2026 — okaihen recepisce modifiche di kaiHEN 1.0.0

Il commit del 30 dicembre integra nel fork alcune modifiche upstream della serie 1.0.0: aumenta le sessioni disponibili per il loader, corregge la gestione delle risorse e di LayeredFS durante la ricarica e passa al protocollo plugin v15. Sono modifiche ai sorgenti, non una conferma di compatibilità con tutti i plugin o con firmware più recenti. Il firmware di riferimento della scena kaiHEN resta 23.0.1; nessuna nuova vulnerabilità né release binaria del fork verificata.

[Fonte originale](https://github.com/HerXayah/okaihen/commit/4ff67b429fdc04f93216bf7f6d8a32a54ba7b6dc)

## Aggiornamento del 1 gennaio 2027 — rimosso il plugin-host sperimentale

Alle 05:50 UTC del 1 gennaio HerXayah ha rimosso dai sorgenti di okaihen il componente `plugin-host`, il plugin dimostrativo `echo-plugin`, i relativi test e la documentazione di migrazione. Il diff elimina anche il routing dedicato ai moduli NRO ospitati. L'architettura descritta all'inizio dell'articolo va quindi considerata un esperimento precedente, non una funzionalità presente nel ramo aggiornato. Non è dimostrato che ogni altra modalità di reload sia stata rimossa: l'impatto sui plugin esistenti richiede verifiche.

La modifica riguarda il fork, non kaiHEN ufficiale. Nessuna nuova release binaria, prova indipendente su console o estensione della compatibilità firmware è stata accertata. [Commit originale](https://github.com/HerXayah/okaihen/commit/5d78cebf182ec1be43acb9c470b5f2377282173e).

## Aggiornamento del 1° gennaio 2027 — Letture RomFS dirette in sviluppo

Il fork sperimenta dal 1° gennaio una lettura diretta dalla microSD delle risorse RomFS contenute senza compressione in un archivio NSD compatibile, evitando alcuni passaggi intermedi. Se la lettura diretta non è applicabile, resta il percorso precedente. Il codice aggiunge contatori diagnostici per tempi e quantità di dati letti; non sono stati pubblicati benchmark che dimostrino un aumento delle prestazioni su console. È una modifica sperimentale dei sorgenti del fork, non una release di kaiHEN ufficiale né supporto a nuovi firmware.

[Fonte 1](https://github.com/HerXayah/okaihen/commit/a8c05d6a30841e8eb9d2ea94c37856bd265c5a70)
