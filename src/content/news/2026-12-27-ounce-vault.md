---
slug: "ounce-vault"
title: "OunceVault 2.0 beta riunisce mod, salvataggi e trasferimenti USB"
description: "La beta per kaiHEN usa MTP via USB-C e include un companion per Mac, senza richiedere Wi-Fi."
date: "2026-12-27"
category: homebrew
projects: ["ounce-vault"]
sources: ["https://github.com/345688646789-ui/ounce-vault","https://github.com/345688646789-ui/ounce-vault/releases/tag/v2.0.0-b1","https://github.com/345688646789-ui/ounce-vault/releases/tag/v2.0.0-b3","https://github.com/345688646789-ui/ounce-vault/releases/tag/v2.0.0-b5","https://github.com/345688646789-ui/ounce-vault/commit/311d1f40a33c6dded2fe494a6716877ff18baae3","https://github.com/345688646789-ui/ounce-vault/releases/tag/v2.0.0-b6","https://github.com/345688646789-ui/ounce-vault/commit/d4a6233317a32fec0078bb592559fa5cde8ffc5f"]
cover: "images/covers/news/ounce-vault.svg"
coverAlt: "OunceVault — Gestione offline USB"
---

La beta per kaiHEN usa MTP via USB-C e include un companion per Mac, senza richiedere Wi-Fi.

## Che cosa cambia

Gestisce mod ZIP64, backup e ripristino dei salvataggi, copertine e plugin. L'autore dichiara trasferimenti diretti di NUP superiori a 13 GB su hardware reale senza una copia temporanea completa. La release contiene NRO e companion Mac.

## Requisiti e limiti

Switch 2 con kaiHEN; firmware specifico non dichiarato. Companion Mac con Python e libusb. Beta con operazioni di scrittura su console e salvataggi: mantenere backup indipendenti. Le protezioni dichiarate non equivalgono a una verifica di sicurezza.

[Release v2.0.0-b1](https://github.com/345688646789-ui/ounce-vault/releases/tag/v2.0.0-b1)

## Aggiornamento del 29 dicembre 2026 — La beta b3 estende il trasferimento USB ai titoli Switch 1

Il 29 dicembre CATLANTERN ha pubblicato la beta 2.0.0-b3. Secondo le note originali, il collegamento USB-C con il companion Mac gestisce ora anche pacchetti della prima Switch, evitando una copia temporanea integrale prima dell'installazione. Sono previsti anche aggiornamenti e contenuti aggiuntivi; la gestione richiede le chiavi della propria console e copie legittimamente ottenute.

La release elenca un NRO e un archivio per macOS, da aggiornare insieme. Il firmware specifico non è dichiarato, né sono disponibili test indipendenti per le nuove funzioni. Trattandosi di scrittura su memoria interna o SD e gestione dei salvataggi, effettuare backup separati.

[Fonte 1](https://github.com/345688646789-ui/ounce-vault/releases/tag/v2.0.0-b3)

## Aggiornamento del 30 dicembre 2026 — La beta b5 mantiene attivo il collegamento USB

La beta 2.0.0-b5 del 30 dicembre, pubblicata alle 04:25 italiane, elenca un NRO e un archivio per il companion Mac. Il collegamento USB/MTP resta attivo mentre si naviga nelle altre schede, con una barra di avanzamento condivisa. La ricerca offline degli extra raggruppa mod, salvataggi, copertine e contenuti locali per gioco; il companion Mac gestisce anche selezioni di più file o cartelle. Arrivano cinque tracce musicali selezionabili. Non sono stati verificati i binari su console o il firmware minimo; conservare backup indipendenti e usare esclusivamente contenuti legittimi.

[Fonte originale 1](https://github.com/345688646789-ui/ounce-vault/releases/tag/v2.0.0-b5) · [Fonte originale 2](https://github.com/345688646789-ui/ounce-vault/commit/311d1f40a33c6dded2fe494a6716877ff18baae3)

## Aggiornamento del 1 gennaio 2027 — Beta b6 e trasferimento accelerato delle cartelle

La beta 2.0.0-b6, pubblicata il 31 dicembre alle 15:21 italiane, introduce un trasferimento USB delle cartelle in un unico flusso OVPK1: l'autore dichiara velocità da 10 a 20 volte superiori per cartelle con centinaia o migliaia di file, senza benchmark indipendenti. Corregge la gestione dei nomi MTP e aggiunge al companion Mac la compatibilità con DBI della prima Switch. La release elenca tre file: NRO Switch 2, companion Mac e NRO Switch 1 sperimentale, ancora in attesa di test hardware. Il firmware specifico non è dichiarato; conservare backup indipendenti.

[Release b6](https://github.com/345688646789-ui/ounce-vault/releases/tag/v2.0.0-b6) · [Modifiche ai sorgenti](https://github.com/345688646789-ui/ounce-vault/commit/d4a6233317a32fec0078bb592559fa5cde8ffc5f)
