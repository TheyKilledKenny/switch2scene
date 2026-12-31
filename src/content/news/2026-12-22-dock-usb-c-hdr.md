---
slug: "dock-usb-c-hdr"
title: "Switch 2 e dock USB-C, perché il modello esatto cambia il risultato in HDR"
description: "Tre progetti indipendenti descrivono hub Baseus, Cable Matters e UGREEN. Il test a 4K e 60 Hz riguarda una specifica revisione del Baseus BS-OH102."
date: "2026-12-22"
category: pc-accessori
projects: []
sources: ["https://github.com/gabireze/baseus-bs-oh102-switch2-dock","https://github.com/acpatelmd/switch2-hub-patcher","https://blog.nozomi.space/posts/sw2_dock/","https://www.tomshardware.com/video-games/nintendo/software-engineer-cracks-nintendo-switch-2-dock-check-with-gpt-6-3-astra-and-gemini-neon-1-907-byte-patch-turns-baseus-usb-c-hub-into-a-4k-60hz-hdr-dock","https://github.com/gabireze/baseus-bs-oh102-research","https://github.com/czielin/ugreen-switch2-dock","https://github.com/czielin/ugreen-switch2-dock/commit/f0fbeb350dedea58debb889b62597a9d57b48603"]
cover: "images/covers/news/dock-usb-c-hdr.svg"
coverAlt: "Dock USB-C — Baseus e Cable Matters"
---

Due progetti indipendenti descrivono il comportamento di altrettanti hub. Il test a 4K e 60 Hz riguarda una specifica revisione del Baseus BS-OH102.

Per il **Baseus BS-OH102** il ricercatore gabireze riporta un segnale HDR10 a 4K e 60 Hz su un televisore Samsung con Switch 2 aggiornata alla 23.6.0 e VRR disattivato. La prova riguarda l’uscita HDMI, quindi non indica la risoluzione a cui un gioco genera le immagini.

Sul **Cable Matters 201031-BLK** il problema studiato è diverso. Il televisore poteva interpretare male le informazioni sul colore e mostrare un HDR sbiadito. L’autore ha provato un solo esemplare e segnala che il VRR non funziona anche quando l’opzione appare sulla console.

## Limiti delle prove

I risultati riguardano hub modificati e revisioni precise. Una modifica del firmware può rendere inutilizzabile l’adattatore. Non si può dedurre la compatibilità di un acquisto dal solo nome commerciale.

[Fonte originale](https://github.com/gabireze/baseus-bs-oh102-switch2-dock) · [Fonte 2](https://github.com/acpatelmd/switch2-hub-patcher) · [Fonte 3](https://blog.nozomi.space/posts/sw2_dock/)

## Aggiornamento del 31 dicembre 2026 — Il Baseus arriva alla stampa: cosa è stato davvero provato

Il 31 dicembre Tom's Hardware ha approfondito il lavoro già documentato da Gabriel de Rezende Gonçalves, non una nuova vulnerabilità della console. Il repository originale descrive sette iterazioni fisiche del firmware dell'hub VL103 138.81.2.38; sulla singola unità modificata e una Switch 2 23.6.0 l'autore riferisce video 4K/60 Hz HDR10, audio, Ethernet, tastiera USB e ricarica contemporanei. Il dispositivo continua a funzionare anche come hub su Windows. L'HDR è stato valutato visivamente, senza strumenti di misura; il VRR non è supportato e il primo risveglio dopo la connessione a console bloccata può non mostrare immagini.

La modifica riguarda il firmware dell'accessorio, non quello Nintendo, e non richiede kaiHEN. Il codice non distribuisce firmware proprietari. Non è una garanzia per altre revisioni hardware: un aggiornamento errato può rendere inutilizzabile l'hub. Non sono stati verificati test indipendenti.

[Fonte 1](https://www.tomshardware.com/video-games/nintendo/software-engineer-cracks-nintendo-switch-2-dock-check-with-gpt-6-3-astra-and-gemini-neon-1-907-byte-patch-turns-baseus-usb-c-hub-into-a-4k-60hz-hdr-dock) · [Fonte 2](https://github.com/gabireze/baseus-bs-oh102-research)

## Aggiornamento del 31 dicembre 2026 — Un terzo dock, UGREEN 10-in-1

Il progetto indipendente di czielin, pubblicato il 31 dicembre, riguarda la docking station UGREEN 10-in-1 con due HDMI, identificata dall'ASIN B0BXDQS4BD e dal controller USB-C Power Delivery Fresco Logic FL7102. La modifica interessa 338 byte del firmware di quel controller, senza sostituire il firmware Nintendo. Il codice disponibile include un programma Windows per controllare la revisione, conservare una copia di sicurezza, applicare la modifica e ripristinarla; accetta esclusivamente il firmware originale riconosciuto.

L'autore riferisce di aver ottenuto la modalità TV e la ricarica su una Switch 2 collegata via HDMI a un monitor Acer KA240H a 1080p, usando un alimentatore USB-C PD. Il dock ha continuato a funzionare con un portatile Windows 11. Non sono stati verificati 4K, HDR, la seconda HDMI con Switch 2, Ethernet e periferiche USB sulla console, né lunghe sessioni di gioco; il firmware della console non è indicato. È un test su un unico esemplare, non una conferma di compatibilità con tutti i dock UGREEN. La modifica può rendere inutilizzabile l'accessorio e non dimostra lo sblocco di nuovi firmware della console.

[Repository e sorgenti](https://github.com/czielin/ugreen-switch2-dock) · [Commit originale](https://github.com/czielin/ugreen-switch2-dock/commit/f0fbeb350dedea58debb889b62597a9d57b48603)
