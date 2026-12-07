---
slug: "pkforge-switch2"
title: "PKForge 0.5.2: modifica i salvataggi Pokémon direttamente su Switch 2"
description: "Editor dei salvataggi Pokémon direttamente sulla console, con backup e supporto a quattro giochi dichiarato dall'autore."
date: "2026-12-07"
category: homebrew
featured: false
projects: ["pkforge-switch2","kaihen"]
sources: ["https://github.com/silver115/PKForge-Switch2","https://github.com/silver115/PKForge-Switch2/releases/tag/v0.5.2","https://github.com/sofianeelhor/PKForge"]
cover: "images/covers/news/pkforge-switch2.svg"
coverAlt: "PKForge 0.5.2 — Editor salvataggi Pokémon"
---

PKForge, editor basato su PKHeX.Core, ha un porting homebrew per Switch 2. La versione 0.5.2 è stata pubblicata il 6 dicembre e il binario è stato ricostruito il 7 dicembre senza gli script di test inclusi per errore nella prima distribuzione.

## Quali giochi supporta

L'autore dichiara di aver verificato lettura, scrittura, caricamento nel gioco e ripristino dei salvataggi di Pokémon Legends: Z-A, Violetto, Leggende Pokémon: Arceus e Let's Go Pikachu. Non è ancora supportata la scrittura per Scarlatto, Let's Go Eevee, Spada, Scudo, Diamante Lucente e Perla Splendente. La modalità dock non è stata testata.

## Le novità della 0.5.2

Le immagini dei Pokémon e degli oggetti vengono scaricate quando servono e conservate sulla microSD, evitando il precedente pacchetto da 600 MB. Arriva anche una notifica delle nuove versioni, senza installazione automatica. La release contiene il NRO e un video dimostrativo registrato sulla console secondo l'autore. Alcune funzioni online non sono ancora state provate su hardware.

## Requisiti e rischi

Servono kaiHEN, hbmenu e circa 230 MB liberi sulla microSD. Il firmware dichiarato per i test è 23.0.1. L'editor crea punti di ripristino e backup prima di scrivere, ma questo non elimina il rischio di corruzione dei salvataggi. Conserva una copia separata e non utilizzare Pokémon modificati nei servizi online: si rischia il ban dell'account. Il controllo di legalità di PKHeX non garantisce la sicurezza online. Non abbiamo effettuato test indipendenti.
