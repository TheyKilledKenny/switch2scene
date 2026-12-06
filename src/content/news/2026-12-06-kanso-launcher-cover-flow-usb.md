---
slug: "kanso-launcher-cover-flow-usb"
title: "Kanso: un nuovo launcher 3D per Switch 2, con companion USB"
description: "La prima release del launcher Rust porta Cover Flow, mod LayeredFS e trasferimento MTP; la 0.1.1 corregge i file oltre 4 GiB."
date: "2026-12-06"
category: loaders
featured: true
projects: ["kanso"]
sources: ["https://github.com/v0lumehi/kanso/releases/tag/v0.1.0","https://github.com/v0lumehi/kanso/releases/tag/v0.1.1","https://github.com/v0lumehi/kanso"]
cover: "images/covers/news/kanso-launcher-cover-flow-usb.svg"
coverAlt: "Kanso — Cover Flow e USB 3.0"
---

Il 5 dicembre v0lumehi ha pubblicato Kanso (簡素), un nuovo launcher homebrew per Nintendo Switch 2 scritto in Rust. Non si limita a mostrare una lista di giochi: riunisce libreria, mod, applicazioni ed emulatori in un'interfaccia pensata per la GPU.

## Una libreria navigabile in 3D

Kanso offre una schermata con copertine, una vista Cover Flow tridimensionale, navigazione tramite controller e touch, e decodifica delle immagini in background. Include strumenti per elaborare i propri dump, organizzare i profili LayeredFS e attivare o disattivare mod per gioco. Le ROM retro vengono passate a emulatori esterni compatibili: Kanso non è un nuovo emulatore.

## Companion e USB 3.0

Le release includono Kanso Companion per Windows e Linux x86_64 e macOS Apple Silicon. Il programma sincronizza copertine, rileva versioni delle applicazioni e trasferisce file via USB MTP. La 0.1.1, pubblicata lo stesso giorno della prima release, corregge un blocco del trasferimento per file superiori a 4 GiB e problemi di framing sul PC. È una funzione di trasferimento sulla scheda della console, non la lettura dei giochi in streaming dal PC.

Serve kaiHEN già funzionante. Il README mostra schermate dichiarate come acquisite su hardware Switch 2, ma non stabilisce compatibilità universale dei giochi o del firmware. Utilizzate contenuti posseduti e conservate copie dei salvataggi.
