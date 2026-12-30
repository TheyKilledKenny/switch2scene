---
slug: "drasticds-nx"
title: "DraSticDS_nx 1.3.3 porta l'emulatore Nintendo DS su Switch 2"
description: "Il port di DraStic introduce un NRO dedicato alla nuova console, migliorie grafiche, correzioni ai salvataggi e un launcher TV a 1080p."
date: "2026-12-29"
category: emulatori
projects: ["drasticds-nx"]
sources: ["https://github.com/NaGaa95/DrasticDS_nx","https://github.com/NaGaa95/DrasticDS_nx/releases/tag/1.3.3","https://github.com/NaGaa95/DrasticDS_nx/commit/784f3c4ab7ca408275c8dc93122ad52dcd3ec872"]
cover: "images/covers/news/drasticds-nx.svg"
coverAlt: "DraStic DS su Switch 2 — Release 1.3.3"
---

Il 29 dicembre alle 21:20 italiane NaGaa95 ha pubblicato DraSticDS_nx 1.3.3. Il port esegue il core ARM64 Android di DraStic in un ambiente nativo adattato alla console. La novità più importante è il supporto Nintendo Switch 2: la release elenca un NRO dedicato alla nuova console e uno per la prima Switch.

## Cosa cambia nella 1.3.3

Arriva uno sfondo ambientale che segue i colori del gioco. Il progetto aggiorna Mesa a 26.3.3 per Horizon SDK e corregge problemi di nebbia, pixel, effetti di linea e risoluzione in modalità TV con Deko3D. Vengono corretti anche alcuni salvataggi EEPROM da 8 KB e bug nell'emulazione della CPU.

Il launcher funziona a 1080p sul televisore, esegue più rapidamente la scansione dei giochi e copia file in background. Le connessioni SMB sono più resilienti. I 1080p riguardano il launcher, non una promessa di risoluzione o velocità per tutti i giochi DS.

## Requisiti e limiti

Il README indica un ambiente homebrew con memoria piena e supporto JIT, oltre ai propri giochi e file BIOS/firmware DS. La release non specifica il firmware esatto utilizzato su Switch 2 e non dimostra compatibilità con 23.5.0 o 23.6.0. Non abbiamo eseguito test su hardware né verificato il contenuto dei binari.

[Release 1.3.3](https://github.com/NaGaa95/DrasticDS_nx/releases/tag/1.3.3) · [Documentazione](https://github.com/NaGaa95/DrasticDS_nx)

## Aggiornamento del 30 dicembre 2026

Nei sorgenti è arrivata la generazione di fotogrammi LSFG 4, che richiede Lossless Scaling 3.3 o successivo. Il commit aggiunge la selezione del modello e aggiorna la gestione degli shader; con una DLL precedente resta disponibile LSFG 3.1. La pagina delle release continua a mostrare 1.3.3: non è verificato un nuovo binario 1.3.4. [Commit](https://github.com/NaGaa95/DrasticDS_nx/commit/784f3c4ab7ca408275c8dc93122ad52dcd3ec872).
