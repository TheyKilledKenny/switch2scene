---
slug: "versionforge-210-backup-aggiornamenti"
title: "VersionForge 2.1.0: torna alla versione originale dei giochi"
description: "Backup degli aggiornamenti su microSD e ripristino successivo per giochi Switch e Switch 2."
date: "2026-12-06"
category: homebrew
featured: false
projects: ["versionforge","versionforge-fork"]
sources: ["https://github.com/MaxLiebe/VersionForge/releases/tag/v2.1.0","https://github.com/MaxLiebe/VersionForge","https://github.com/jasdhfafdsf-web/VersionForge/releases/tag/v2.4.0","https://github.com/jasdhfafdsf-web/VersionForge/commit/5b5d239c013e9714937e037dd0eee4e2fe81b26e"]
cover: "images/covers/news/versionforge-210-backup-aggiornamenti.svg"
coverAlt: "VersionForge 2.1.0 — Backup e ripristino"
---

Il 6 dicembre è arrivato VersionForge 2.1.0, un homebrew di Amalox per Switch 2 con kaiHEN. L'idea è poter tornare alla versione base di un gioco già installato senza perdere definitivamente il suo aggiornamento.

## Aggiornamenti da conservare

L'app salva sulla microSD i contenuti e i metadati dell'aggiornamento installato, quindi lo rimuove dalla console. In seguito può ripristinarlo dal backup. Supporta giochi Switch e Switch 2 installati sulla nuova console, ma non gira sulla Switch originale. Può anche azzerare il requisito di versione minima di avvio per un titolo già riportato alla versione precedente.

La 2.1.0 sposta i backup fuori dalla cartella del menu homebrew e migra automaticamente quelli della serie 2.0.x senza sovrascrivere i file già presenti.

## Requisiti e limiti

Serve kaiHEN funzionante e spazio sufficiente sulla microSD. Il firmware esatto non è dichiarato. I salvataggi creati con versioni recenti potrebbero non funzionare con la 1.0.0: conservatene una copia indipendente. L'app non può modificare il titolo host mentre è in uso né eliminare tutte le restrizioni imposte da Nintendo. Non è un downgrade del firmware o un nuovo exploit. Le funzionalità sono documentate dall'autore, non verificate da test indipendenti.

## Aggiornamento del 7 dicembre: il fork 2.4.0

Il fork di jasdhfafdsf-web aggiunge l'installazione di aggiornamenti personali trasferiti dal PC sulla microSD, oltre al ripristino dei backup creati dall'app. Accetta NSP o cartelle estratte, non NSZ; verifica la corrispondenza con il gioco e lo spazio libero. L'opzione è prevista per titoli senza aggiornamento installato. Il file sorgente sulla scheda viene conservato.

La [release 2.4.0](https://github.com/jasdhfafdsf-web/VersionForge/releases/tag/v2.4.0) contiene il NRO, ma l'autore dichiara che la build non è ancora stata confermata su console. Non va confusa con una nuova release dell'upstream MaxLiebe. Il README descrive anche la gestione dell'avviso di aggiornamento, che modifica la lista versioni della console: non elimina tutte le restrizioni Nintendo. Backup dei salvataggi consigliato; firmware minimo non dichiarato.
