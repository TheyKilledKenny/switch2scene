---
slug: "versionforge-210-backup-aggiornamenti"
title: "VersionForge 2.1.0: torna alla versione originale dei giochi"
description: "Backup degli aggiornamenti su microSD e ripristino successivo per giochi Switch e Switch 2."
date: "2026-12-06"
category: homebrew
featured: false
projects: ["versionforge"]
sources: ["https://github.com/MaxLiebe/VersionForge/releases/tag/v2.1.0","https://github.com/MaxLiebe/VersionForge"]
cover: "images/covers/news/versionforge-210-backup-aggiornamenti.svg"
coverAlt: "VersionForge 2.1.0 — Backup e ripristino"
---

Il 6 dicembre è arrivato VersionForge 2.1.0, un homebrew di Amalox per Switch 2 con kaiHEN. L'idea è poter tornare alla versione base di un gioco già installato senza perdere definitivamente il suo aggiornamento.

## Aggiornamenti da conservare

L'app salva sulla microSD i contenuti e i metadati dell'aggiornamento installato, quindi lo rimuove dalla console. In seguito può ripristinarlo dal backup. Supporta giochi Switch e Switch 2 installati sulla nuova console, ma non gira sulla Switch originale. Può anche azzerare il requisito di versione minima di avvio per un titolo già riportato alla versione precedente.

La 2.1.0 sposta i backup fuori dalla cartella del menu homebrew e migra automaticamente quelli della serie 2.0.x senza sovrascrivere i file già presenti.

## Requisiti e limiti

Serve kaiHEN funzionante e spazio sufficiente sulla microSD. Il firmware esatto non è dichiarato. I salvataggi creati con versioni recenti potrebbero non funzionare con la 1.0.0: conservatene una copia indipendente. L'app non può modificare il titolo host mentre è in uso né eliminare tutte le restrizioni imposte da Nintendo. Non è un downgrade del firmware o un nuovo exploit. Le funzionalità sono documentate dall'autore, non verificate da test indipendenti.
