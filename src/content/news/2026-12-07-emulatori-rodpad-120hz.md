---
slug: "emulatori-rodpad-120hz"
title: "SW2PS2, SW2SNES e SW2NES: emulazione più fluida a 120 Hz"
description: "Tre emulatori di Rodpad introducono tecniche per migliorare la percezione del movimento sui display compatibili."
date: "2026-12-07"
category: emulatori
featured: true
projects: ["sw2ps2","sw2nes","sw2snes"]
sources: ["https://github.com/Rodpad/SW2PS2/releases/tag/v1.8.1","https://github.com/Rodpad/SW2SNES/releases/tag/v1.6.1","https://github.com/Rodpad/SW2NES/releases/tag/v2.18.1-experimental.8","https://github.com/Rodpad/SW2NES/commit/b6083c950edbb3d0752d3214b989b61eacb3e4e9","https://github.com/Rodpad/SW2NES/releases/tag/v2.18.1","https://github.com/Rodpad/SW2NES/releases/tag/v2.18.2","https://github.com/Rodpad/SW2SNES/releases/tag/v1.6.2","https://github.com/Rodpad/SW2PS2/releases/tag/v1.8.2"]
cover: "images/covers/news/emulatori-rodpad-120hz.svg"
coverAlt: "Emulatori Rodpad — BFI e frame generation a 120 Hz"
---

Il 6 dicembre Rodpad ha pubblicato SW2PS2 1.8.1 e SW2SNES 1.6.1. Insieme alla recente build sperimentale di SW2NES, portano nuove opzioni di movimento sui display a 120 Hz della Switch 2 e sui televisori compatibili.

## PS2 e Super Nintendo

SW2PS2 1.8.1 introduce l'inserimento di fotogrammi neri (BFI) e due modalità di generazione dei fotogrammi, una delle quali orientata a ridurre la latenza. Migliora anche la gestione di giochi a 30 e 60 fps e corregge lampi luminosi durante BFI. SW2SNES 1.6.1 aggiunge simulazione del fascio CRT, BFI e frame generation, con miglioramenti alla cadenza dei fotogrammi e supporto VRR per giochi PAL a 50 Hz. Entrambe le release correggono il passaggio involontario dei comandi dal menu al gioco.

## NES

SW2NES 2.18.1-experimental.8, del 4 dicembre, introduce simulazione CRT e fotogrammi intermedi, con cadenza a 120 Hz dove supportata. La modalità di interpolazione descritta aggiunge un intervallo di refresh di ritardo. Il 6 dicembre compare un commit 2.18.1, ma non è stata accertata una corrispondente release stabile scaricabile.

## Cosa significano davvero i 120 Hz?

BFI può ridurre la sfocatura percepita inserendo immagini nere, a scapito della luminosità e con possibile flicker. La generazione di fotogrammi produce immagini intermedie: non raddoppia la frequenza della simulazione originale del gioco. Non è quindi una garanzia di 120 fps nativi. Le modifiche sono documentate dagli autori; non disponiamo di misure indipendenti di latenza o prestazioni. Serve un ambiente kaiHEN compatibile, con propri giochi e BIOS quando richiesti. Il firmware preciso non è specificato nelle note delle release.

## Aggiornamento del 9 dicembre — cornici TV e nuovi controlli video

L'8 dicembre sono uscite le release stabili [SW2NES 2.18.2](https://github.com/Rodpad/SW2NES/releases/tag/v2.18.2) e [SW2SNES 1.6.2](https://github.com/Rodpad/SW2SNES/releases/tag/v1.6.2). Entrambe aggiungono cornici TV e regolazioni dell'immagine, migliorano il passaggio tra cornici e la nitidezza degli shader CRT curvi. L'overscan dispone ora di tre livelli; le impostazioni indicano se si sta modificando il singolo gioco o il profilo predefinito. Gli screenshot attendono la chiusura del menu senza congelare l'immagine. Lo shader None viene sostituito da Sharp bilinear.

È inoltre confermata la release stabile [SW2NES 2.18.1](https://github.com/Rodpad/SW2NES/releases/tag/v2.18.1) del 6 dicembre, con frame generation, simulazione CRT e BFI a 120 Hz, oltre alla riduzione del flicker con alcuni shader. Le nuove release dell'8 dicembre si concentrano sulla resa visiva, non su nuovi exploit o incrementi misurati delle prestazioni. Firmware preciso e test indipendenti non documentati.

## Integrazione del 9 dicembre — SW2PS2 1.8.2

Anche l'emulatore PS2 ha ricevuto l'8 dicembre una [release stabile 1.8.2](https://github.com/Rodpad/SW2PS2/releases/tag/v1.8.2). Oltre alle cornici TV e alle regolazioni dell'immagine condivise con NES e SNES, introduce il fast-forward configurabile, due profili CPU (75% ottimizzato e 100% pieno) e una gestione semplificata dell'antialiasing. Il fast-forward accelera la simulazione, a differenza della generazione di fotogrammi intermedi. Nessun benchmark indipendente o firmware preciso è indicato nelle note.
