---
slug: "infinitefusion-switch2"
title: "Pokémon Infinite Fusion: progetto porting per Switch 2"
description: "Adattamento di mkxp-z per eseguire il fangame RPG Maker sulla console."
date: "2026-12-10"
category: porting
featured: false
projects: ["infinitefusion-switch2"]
sources: ["https://github.com/C0D-3/Switch2-InfiniteFusion","https://github.com/C0D-3/Switch2-InfiniteFusion-InfiniteFusion2/blob/main/README.md","https://github.com/C0D-3/Switch-and-Switch2-InfiniteFusion-InfiniteFusion2/commit/79cdd112f7e40e0f7545a6542d5a0399d2aaa54e","https://github.com/C0D-3/Switch-and-Switch2-InfiniteFusion-InfiniteFusion2/releases/tag/Release"]
cover: "images/covers/news/infinitefusion-switch2.svg"
coverAlt: "Infinite Fusion — Sorgenti"
---

Il repository documenta un adattamento di mkxp-z per eseguire Pokémon Infinite Fusion su Switch 2. Riprende il port Switch di GQster e il fork mkxp-z-nx di eonlynx, aggiungendo modifiche per la nuova console, la ricerca degli sprite su FAT32 e gli indici offline.

Il README descrive l'avvio tramite homebrew menu e l'uso del pacchetto di sprite offline. Il progetto è separato dal fangame originale, i cui autori e artisti sono accreditati.

Non è stata verificata una release pubblica né una prova indipendente di compatibilità. La disponibilità dei sorgenti non equivale a una versione installabile verificata.

## Aggiornamento dell'11 dicembre

Il nuovo repository dello stesso autore include anche Infinite Fusion 2 - Hoenn. La documentazione descrive artwork condiviso, cache e slot di salvataggio separati. Sono dichiarati test desktop della mappa iniziale e degli sprite, ma le prove di Hoenn su Switch 2 sono ancora pendenti. Il runtime deriva da mkxp-z-nx di eonlynx e dal port Switch di GQster.

## Aggiornamento del 14 dicembre 2026 — Transfer Box e correzioni

Il commit denominato v0.1.1 TB + Bugfix interviene sugli script Ruby di entrambe le varianti Infinite Fusion e Infinite Fusion 2: gestione del deposito Pokémon, selezione multipla e Transfer Box. Si tratta di modifiche al codice, non di una nuova release binaria verificata. La compatibilità della regione Hoenn su Switch 2 resta da confermare con prove su hardware.

## Aggiornamento del 15 dicembre 2026

La release iniziale dichiara Infinite Fusion 1 giocabile su Switch 2 e test parziali per Infinite Fusion 2. Il README conferma launcher distinti per Atmosphère e kaiHEN, condivisione degli sprite e Transfer Box. Per Hoenn la validazione fisica completa rimane pendente. Nessun test indipendente; usare i canali ufficiali degli autori del fangame per i dati.

- [Release originale](https://github.com/C0D-3/Switch-and-Switch2-InfiniteFusion-InfiniteFusion2/releases/tag/Release)
