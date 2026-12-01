---
slug: "sw2ps2-fat32-tekken"
title: "SW2PS2: Tekken Tag a 60 FPS e immagini PS2 oltre il limite FAT32"
description: "La serie 1.7.0 sperimentale introduce memory card grafiche, ISO suddivise e ottimizzazioni che riducono i rallentamenti."
date: "2026-12-01"
category: emulatori
featured: false
projects: ["sw2ps2"]
sources: ["https://github.com/Rodpad/SW2PS2/releases/tag/v1.7.0-experimental.1", "https://github.com/Rodpad/SW2PS2/releases/tag/v1.7.0-experimental.2", "https://github.com/Rodpad/SW2PS2/releases/tag/v1.7.0-experimental.3", "https://github.com/Rodpad/SW2PS2/releases/tag/v1.7.0-experimental.4"]
---

Gli appassionati di PlayStation 2 hanno diversi motivi per tenere d'occhio SW2PS2, il frontend di Rodpad basato su OunceSX2.

## 💿 Finalmente più spazio per i giochi PS2 su FAT32

Le immagini disco possono essere suddivise in più file, superando il limite di 4 GB per singolo file di FAT32. È supportato anche il formato suddiviso di Open PS2 Loader / USBExtreme. Le immagini compresse devono invece restare file singoli. La lettura dei file suddivisi ha superato test sintetici, ma l'autore richiede ancora prove su Switch 2 reale.

## 🥊 Tekken Tag Tournament a 60 FPS

Experimental 4 mantiene le memory card in RAM durante il gioco, scrivendo comunque i salvataggi sul file della scheda. Riduce inoltre l'overhead della sincronizzazione VU0 con una nuova modalità Fast, che si può sostituire con Accurate se un gioco manifesta problemi.

Nei test dello sviluppatore, Tekken Tag Tournament raggiunge 60 FPS stabili a risoluzione interna 1×. La quota di frame in ritardo scende dal 7–9% all'1–2%. Sono risultati relativi a quel gioco e alla configurazione provata, non a tutto il catalogo PS2.

## 🗂️ Memory card e save state

Le build precedenti della stessa serie hanno introdotto gestione grafica delle memory card, import/export di salvataggi PSU, avvio del BIOS e una griglia di save state con anteprime. La quarta build migliora anche gli shader CRT alle risoluzioni interne 2× e 4×, ancora da verificare su hardware reale.

Il progetto resta in fase sperimentale. Utilizzate i vostri BIOS e giochi originali e conservate copie dei salvataggi.
