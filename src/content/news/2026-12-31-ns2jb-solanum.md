---
slug: "ns2jb-solanum"
title: "ns2jb di Solanum: SmileBASIC 4 senza host dopo la preparazione"
description: "La v1.0.0 del fork semi-untethered dichiara l’avvio di kaiHEN offline da SmileBASIC 4 Full e Demo su firmware 23.0.1."
date: "2026-12-31"
category: jailbreak
projects: ["ns2jb-solanum"]
sources: ["https://gitlab.com/so1anum/ns2jb/-/releases/v1.0.0","https://gitlab.com/so1anum/ns2jb","https://gitlab.com/so1anum/ns2jb/-/blob/v1.0.0/README.md","https://gitlab.com/so1anum/ns2jb/-/tags","https://gitlab.com/so1anum/ns2jb/-/releases/v1.0.4","https://bettergamingyt.com/news/2027-01-01-switch-2-jailbreak-without-pc"]
cover: "images/covers/news/ns2jb-solanum.svg"
coverAlt: "ns2jb semi-untethered — Edizione Solanum per SmileBASIC 4"
---

SmileBASIC 4 è un ambiente per programmare sulla console, usato qui come punto di ingresso per avviare kaiHEN, l'ambiente per le applicazioni non ufficiali. ns2jb è la catena di vulnerabilità utilizzata per raggiungerlo. Il progetto di Solanum pubblica la versione 1.0.0 della propria edizione semi-untethered di ns2jb. Le note originali indicano SmileBASIC 4, sia Full sia Demo, e il firmware 23.0.1. Dopo la preparazione iniziale, secondo l'autore, non è più necessario un computer, uno smartphone o una connessione di rete per ciascuna riattivazione di kaiHEN.

## Che cosa cambia

L'edizione include un installer per la preparazione e gli aggiornamenti, con archivi di salvataggio opzionali per entrambe le edizioni dell'app. La pagina della release elenca anche il file con le somme di controllo SHA-256. Si tratta di una variante di ns2jb, distinta dalle distribuzioni upstream e dai percorsi basati su altri giochi.

## Requisiti e limiti

La versione 1.0.0 non rappresenta un nuovo exploit del kernel né un CFW persistente: dopo lo spegnimento occorre riattivare kaiHEN. Nessun bypass per firmware 23.5.0 o 23.6.0 è dimostrato. Rimangono i rischi per la NAND e i salvataggi propri dell'ambiente sperimentale. Le funzionalità sono dichiarate nelle note originali della release, consultate il 31 dicembre; l'orario assoluto di pubblicazione non è stato accertato. Non abbiamo scaricato o collaudato i pacchetti su console.

[Note di rilascio originali](https://gitlab.com/so1anum/ns2jb/-/releases/v1.0.0)

## Aggiornamento del 2 gennaio 2027 — requisiti precisati

La documentazione della versione 1.0.0 indica espressamente **SmileBASIC 4.4.9** completo oppure **demo 4.4.6**, installati nella memoria interna della console, e firmware 23.0.1. La pagina indicizzata della release elenca l'installer, due archivi di salvataggio distinti e le somme di controllo. Non abbiamo scaricato o collaudato questi file e l'orario assoluto di pubblicazione resta incerto.

### Approfondimento tecnico

La preparazione iniziale richiede un dispositivo esterno; la successiva riattivazione avviene localmente tramite il programma conservato nell'ambiente SmileBASIC. Gli archivi di salvataggio opzionali sostituiscono il salvataggio esistente della rispettiva edizione: la documentazione raccomanda di conservarne una copia. Il progetto resta sperimentale e non estende la compatibilità a firmware più recenti.

[Requisiti documentati per la v1.0.0](https://gitlab.com/so1anum/ns2jb/-/blob/v1.0.0/README.md)

## Aggiornamento del 2 gennaio 2027 — confermata la versione 1.0.4

L'elenco ufficiale delle versioni del fork ns2jb di Solanum conferma i tag 1.0.1, 1.0.2, 1.0.3 e 1.0.4; l'ultimo è datato 31 dicembre 2026. Better Gaming riferisce che la 1.0.4 corregge alcuni avvii falliti con microSD più lente. La conferma è parziale: il tag e la voce della release sono verificabili, mentre non siamo riusciti a leggere le note complete o l'elenco dei pacchetti della 1.0.4. Non abbiamo effettuato prove sulla console.

Il progetto continua a usare SmileBASIC 4, l'app di programmazione che permette di avviare kaiHEN senza computer dopo la preparazione. Il firmware di riferimento resta 23.0.1; nessuna nuova compatibilità con 23.5.0 o 23.6.0 è dimostrata.

### Approfondimento tecnico

Il tag v1.0.4 è associato al commit 0cf9f44f, il cui titolo indica un limite temporale per il ripristino della terza fase della catena. Il dettaglio del codice e la disponibilità degli asset non sono verificati. Non è un exploit kernel né una modifica permanente; restano i rischi per la console e i salvataggi.

[Elenco ufficiale dei tag](https://gitlab.com/so1anum/ns2jb/-/tags) · [Pagina della release](https://gitlab.com/so1anum/ns2jb/-/releases/v1.0.4) · [Riscontro di Better Gaming](https://bettergamingyt.com/news/2027-01-01-switch-2-jailbreak-without-pc)
