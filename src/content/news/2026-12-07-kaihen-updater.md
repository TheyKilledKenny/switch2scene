---
slug: "kaihen-updater"
title: "kaiHEN Updater: aggiornare e ricaricare HEN senza riavviare"
description: "Il nuovo strumento di ouncebrew propone aggiornamento online, installazione da ZIP e ricarica a caldo."
date: "2026-12-07"
category: homebrew
featured: false
projects: ["kaihen-updater","kaihen"]
sources: ["https://github.com/ouncebrew/kaihen-updater","https://github.com/ouncebrew/kaihen-updater/releases/tag/1.0.0","https://github.com/ouncebrew/kaihen/pull/65","https://github.com/ouncebrew/kaihen/pull/70","https://github.com/ouncebrew/kaihen-updater/commit/94fe4ea30eca533d8210a6766694a611e57d3ec1","https://github.com/ouncebrew/kaihen-updater/commit/b3f127176c0284bc1f423e022e8cecea4e179b32","https://github.com/redraz/kaihen-updater","https://github.com/redraz/kaihen-updater/commit/f63224cf3b6e05229902f614bcdab5d5e4f0543f"]
cover: "images/covers/news/kaihen-updater.svg"
coverAlt: "kaiHEN Updater — Strumenti per kaiHEN"
---

Il 7 dicembre ouncebrew ha pubblicato kaiHEN Updater 1.0.0, con il file kaihen-updater.nro tra gli asset della release. L'obiettivo è evitare il riavvio completo della console quando si aggiorna l'ambiente homebrew.

## Tre modalità

Il README descrive il download dell'ultima versione di kaiHEN, l'installazione da un archivio ZIP presente sulla microSD e la ricarica dopo la sostituzione manuale dei file. Il punto chiave è il supporto hot reload, cioè la possibilità di sostituire l'ambiente mentre la console è accesa.

## Attenzione ai requisiti

L'app richiede esplicitamente una build kaiHEN con la funzione proposta nella PR #65. La presenza del NRO non dimostra che la funzione sia già disponibile nella release ufficiale di kaiHEN. Non è un nuovo exploit, non rende HEN persistente e non amplia i firmware compatibili. Il firmware numerico non è dichiarato; non abbiamo test indipendenti.

## Aggiornamento — 8 dicembre 2026

La PR #65 è stata integrata nel ramo main di kaiHEN: il reload sostituisce HEN e RO, reinstalla LayeredFS e riavvia i plugin. L'autore dichiara dieci ricariche consecutive su console con quattro plugin attivi. La prima installazione richiede comunque un riavvio; il bootstrap non viene sostituito e durante il reload non devono essere aperte altre applicazioni.

Anche la PR #70 è stata integrata: corregge problemi nel reload e nella gestione dei plugin e modifica il comportamento del tasto R, che deve rimanere premuto durante l'avvio del gioco per aprire hbmenu. L'autore dichiara test su console e host, con due controlli aggiunti dopo i test su console. Si tratta di codice integrato nel ramo di sviluppo, non di una nuova release stabile confermata. Nessuna nuova compatibilità firmware dimostrata.

## Aggiornamento — 8 dicembre 2026

Il commit 94fe4ea introduce nei sorgenti la selezione degli ZIP kaiHEN presenti nella radice della SD, identificati dal contenuto anziché dal nome. Si può scegliere la versione e conservare o eliminare l'archivio; per le versioni senza hot reload è richiesto il riavvio. La release pubblica rimane 1.0.0: queste modifiche non sono ancora confermate in un nuovo NRO distribuito.

## Aggiornamento — 11 dicembre 2026

Il commit del 10 dicembre introduce il confronto delle versioni kaiHEN a tre componenti (ad esempio 1.0.2 e 1.0.10), considerando precedenti tutte le build con numerazione basata sulla data. La modifica riguarda anche l'ordinamento degli ZIP locali e il riconoscimento degli aggiornamenti online. Sono presenti nuovi casi di test nel codice, ma non ne abbiamo verificato l'esecuzione. Questo cambiamento prepara il nuovo schema di numerazione: non dimostra che kaiHEN 1.0.0 sia già stato pubblicato né che siano supportati nuovi firmware.

## Aggiornamento del 22 dicembre 2026 — Il fork di redraz cambia il progetto di riferimento

Il 22 dicembre il fork di redraz ha cambiato il collegamento usato per gli aggiornamenti, passando dal progetto principale al ramo di SeanHeuc. È una differenza da controllare quando si confrontano le versioni. Il cambiamento non equivale a una nuova release ufficiale di kaiHEN.

[Fonte originale](https://github.com/redraz/kaihen-updater) · [Fonte complementare](https://github.com/redraz/kaihen-updater/commit/f63224cf3b6e05229902f614bcdab5d5e4f0543f)
