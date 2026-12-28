---
slug: "nas-game-shelf"
title: "NAS Game Shelf sposta la libreria di nx2-relink tra NAS e microSD"
description: "La preview permette di liberare spazio sulla scheda e tenere una copia verificata dei salvataggi sul NAS."
date: "2026-12-19"
category: loaders
projects: ["nas-game-shelf"]
sources: ["https://github.com/bawanag/nas-game-shelf-switch2","https://github.com/bawanag/nas-game-shelf-switch2/releases/tag/1.0.0","https://github.com/bawanag/nas-game-shelf-switch2/releases/tag/1.0.1"]
cover: "images/covers/news/nas-game-shelf.svg"
coverAlt: "NAS Game Shelf — Libreria tra NAS e microSD"
---

Quando la microSD è piena, spesso il problema è decidere cosa togliere senza perdere i progressi. **NAS Game Shelf** propone un catalogo unico per le copie personali già organizzate con nx2-relink. Da Switch 2 si può vedere quali giochi sono sulla scheda, quali sul NAS e quali in entrambe le posizioni.

## Dove resta la partita

Nella modalità che conserva il gioco solo sul NAS, i file voluminosi lasciano la scheda. I salvataggi rimangono in locale e il programma ne confronta una seconda copia sul NAS tramite MD5. Prima di tornare a giocare occorre ricopiare il titolo sulla console. Il tempo dipende quindi dalla dimensione dei file e dalla velocità della rete.

Il progetto si presenta come preview 0.1.0 e richiede una rete locale isolata con SMB2 o SMB3. Non abbiamo verificato i ripristini su hardware. Per i salvataggi importanti conviene mantenere anche un backup indipendente.

## Aggiornamento del 28 dicembre 2026 — Versioni 1.0.0 e 1.0.1

La 1.0.0 aggiunge sincronizzazione nx2-flow, FTP e avvio dal catalogo. La 1.0.1 del 27 dicembre verifica le cancellazioni sul NAS e migliora la gestione delle disconnessioni. FTP non cifra credenziali o dati; usare una LAN isolata. Nessun test indipendente dei ripristini.

[Release 1.0.1](https://github.com/bawanag/nas-game-shelf-switch2/releases/tag/1.0.1)
