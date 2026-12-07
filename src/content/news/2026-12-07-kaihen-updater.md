---
slug: "kaihen-updater"
title: "kaiHEN Updater: aggiornare e ricaricare HEN senza riavviare"
description: "Il nuovo strumento di ouncebrew propone aggiornamento online, installazione da ZIP e ricarica a caldo."
date: "2026-12-07"
category: homebrew
featured: false
projects: ["kaihen-updater","kaihen"]
sources: ["https://github.com/ouncebrew/kaihen-updater","https://github.com/ouncebrew/kaihen-updater/releases/tag/1.0.0","https://github.com/ouncebrew/kaihen/pull/65"]
cover: "images/covers/news/kaihen-updater.svg"
coverAlt: "kaiHEN Updater — Strumenti per kaiHEN"
---

Il 7 dicembre ouncebrew ha pubblicato kaiHEN Updater 1.0.0, con il file kaihen-updater.nro tra gli asset della release. L'obiettivo è evitare il riavvio completo della console quando si aggiorna l'ambiente homebrew.

## Tre modalità

Il README descrive il download dell'ultima versione di kaiHEN, l'installazione da un archivio ZIP presente sulla microSD e la ricarica dopo la sostituzione manuale dei file. Il punto chiave è il supporto hot reload, cioè la possibilità di sostituire l'ambiente mentre la console è accesa.

## Attenzione ai requisiti

L'app richiede esplicitamente una build kaiHEN con la funzione proposta nella PR #65. La presenza del NRO non dimostra che la funzione sia già disponibile nella release ufficiale di kaiHEN. Non è un nuovo exploit, non rende HEN persistente e non amplia i firmware compatibili. Il firmware numerico non è dichiarato; non abbiamo test indipendenti.
