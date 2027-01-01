---
slug: "orbit-switch"
title: "Orbit porta la microSD di Switch 2 sulla scrivania del Mac"
description: "Orbit raccoglie in una finestra la galleria 3D, i trasferimenti USB e le copie delle esportazioni di JKSV e Checkpoint. È disponibile anche per Linux."
date: "2026-12-21"
category: pc-accessori
projects: ["orbit-switch"]
sources: ["https://github.com/appleforever11/orbit-switch/releases/tag/v0.1.0","https://github.com/appleforever11/orbit-switch/tree/v0.2.1","https://github.com/appleforever11/orbit-switch/commit/66aa70053f588fb3641563c61dfbb315946258dd","https://github.com/appleforever11/orbit-switch","https://github.com/appleforever11/orbit-switch/releases/tag/v0.2.2","https://github.com/appleforever11/orbit-switch/commit/186ad0953508b9f4672e775b0456fe03005cceaa","https://github.com/appleforever11/orbit-switch/commit/715e763eec1c504dfcf4456edb736904bdc812e7","https://github.com/appleforever11/orbit-switch/commit/4530fdc5ddc3cba754d8a1d7fd06366c4d6298a3","https://github.com/appleforever11/orbit-switch/releases/tag/v1.2.0","https://github.com/appleforever11/orbit-switch/blob/0b25608b9b8fda27e8a72b1610f225af97ef30ff/docs/Orbit-1.2.0.md","https://github.com/appleforever11/orbit-switch/releases/tag/v2.0.1","https://github.com/appleforever11/orbit-switch/commit/1dc388a612ef6c312ca5cc2ee75373dfc66ee883","https://github.com/appleforever11/orbit-switch/commit/60d104b1ed1fe9d67c8fbac2b1af049e737df373","https://github.com/appleforever11/orbit-switch/releases/tag/v2.1.0","https://github.com/appleforever11/orbit-switch/commit/5f5f1b87d1a085e50380558de8813cf3d14c651a","https://github.com/appleforever11/orbit-switch/releases/tag/v2.1.1","https://github.com/appleforever11/orbit-switch/commit/df76f5b797b8a65d9e1fa4de3093aefbce479b17"]
cover: "images/covers/news/orbit-switch.svg"
coverAlt: "Orbit — Switch e computer via USB"
---

Orbit raccoglie in una finestra la galleria 3D, i trasferimenti USB e le copie delle esportazioni di JKSV e Checkpoint. È disponibile anche per Linux.

Una volta collegata la console, Orbit può mostrare la microSD come un volume sul computer. Il servizio WebDAV usato per questa vista rimane locale. Nella versione 0.2.1 era possibile aggiungere nuovi file fino a **128 MiB** senza sovrascrivere, rinominare o cancellare quelli già presenti tramite il volume.

Dopo il debutto della 0.1.0, la documentazione della **0.2.1** indica che il pacchetto Mac è firmato e autenticato da Apple. L’autore ha verificato il trasferimento USB su Switch 2 con un Mac confrontando i dati copiati.

## Requisiti e limiti

macOS 13 o successivo su Apple Silicon oppure Linux x86-64 con glibc 2.39 o successiva. Accesso homebrew compatibile per la microSD. L’accesso USB da Linux su console fisica resta da verificare. Le copie di JKSV e Checkpoint riguardano salvataggi già esportati.

[Fonte originale](https://github.com/appleforever11/orbit-switch/releases/tag/v0.1.0) · [Fonte 2](https://github.com/appleforever11/orbit-switch/tree/v0.2.1) · [Fonte 3](https://github.com/appleforever11/orbit-switch/commit/66aa70053f588fb3641563c61dfbb315946258dd) · [Fonte 4](https://github.com/appleforever11/orbit-switch)

## Aggiornamento del 22 dicembre 2026 — Via il limite di 128 MiB per i trasferimenti USB

Con **Orbit 0.2.2** si possono inviare più file insieme. Il programma li trasferisce e li verifica a blocchi. Il limite di 128 MiB della versione precedente è stato rimosso, ma rimangono i vincoli della scheda e del servizio USB. Su FAT32 ogni file deve restare sotto 4 GiB.

Nella prova dell’autore tra Mac e Switch 2, il trasferimento di circa 4 GiB ha richiesto 36 secondi. La verifica ha aggiunto altri 33 secondi. I tempi dipendono anche dalla microSD e non sono stati replicati su Linux.

[Fonte originale](https://github.com/appleforever11/orbit-switch/releases/tag/v0.2.2) · [Fonte complementare](https://github.com/appleforever11/orbit-switch/commit/186ad0953508b9f4672e775b0456fe03005cceaa)

## Aggiornamento del 25 dicembre 2026 — La libreria si consulta anche a console scollegata

Orbit 1.0.1 consente di sfogliare 146 schede homebrew anche quando Switch 2 non è collegata al computer. Si possono cercare le app e preparare una selezione prima di accedere alla microSD. Il programma presenta i file da controllare prima dell’installazione.

Le schermate dedicate alla libreria personale e agli aggiornamenti possono mostrare una copia datata dell’ultima scansione. Per conoscere il contenuto attuale della scheda serve una nuova lettura. Su Mac il progetto documenta anche l’integrazione con Finder tramite FSKit.

[Fonte 1](https://github.com/appleforever11/orbit-switch/commit/715e763eec1c504dfcf4456edb736904bdc812e7) · [Fonte 2](https://github.com/appleforever11/orbit-switch/commit/4530fdc5ddc3cba754d8a1d7fd06366c4d6298a3)

## Aggiornamento del 29 dicembre 2026 — Video e file passano sullo stesso cavo USB-C

Orbit 1.2.0 permette di tenere aperta l’anteprima del gioco mentre si sfoglia la microSD o si trasferiscono file. Non occorre più cambiare modalità USB fra le due operazioni.

Per il video in diretta serve Orbit Combo su una Switch 2 compatibile. Il solo collegamento USB o il componente Orbit Link non bastano. Le funzioni disponibili dipendono anche dalla piattaforma del computer.

[Fonte 1](https://github.com/appleforever11/orbit-switch/releases/tag/v1.2.0)

## Integrazione del 29 dicembre 2026 — Registrazione, replay e controllo MCP

La documentazione della 1.2.0 precisa che Capture Studio può registrare in MP4 H.264 con audio stereo e salvare replay da 30, 60 o 120 secondi (la memoria disponibile può ridurre la durata effettiva). Il supporto MCP offre 25 strumenti con permessi separati per osservazione, input, registrazione e file, inizialmente disattivati e azzerati alla disconnessione. Sono funzioni riservate ai Mac Apple Silicon con Orbit Combo su console compatibile; non bastano una Switch 2 stock e un cavo USB. L'autore riferisce un replay di Zelda di 1.800 frame in 30 secondi senza frame persi dall'encoder, e trasferimenti simultanei a 720p60; segnala invece stalli nei trasferimenti a 1080p. Sono test dichiarati, non misure indipendenti.

[Documentazione Orbit 1.2.0](https://github.com/appleforever11/orbit-switch/blob/0b25608b9b8fda27e8a72b1610f225af97ef30ff/docs/Orbit-1.2.0.md).

## Aggiornamento del 30 dicembre 2026 — Orbit 2.0.1 Eclipse: configurazione guidata e nuovi pacchetti Linux

La release del 30 dicembre, pubblicata alle 02:02 UTC, rinnova il modello 3D della console e dei Joy-Con 2, aggiunge una configurazione guidata e una modalità dimostrativa utilizzabile senza hardware. In modalità demo le operazioni lavorano su dati in memoria, non sui file della console.

Sono disponibili un archivio per macOS ARM64, un AppImage Linux x86-64, uno ZIP Linux e un pacchetto DEB, accompagnati da checksum. Per Mac il progetto indica macOS 13 o successivo; per Linux il riferimento è Ubuntu 24.04 e glibc 2.39 o successiva. Le modifiche al modello 3D riguardano il programma desktop e non richiedono un aggiornamento della console. Le funzioni di cattura richiedono comunque Orbit Combo compatibile; non abbiamo provato i nuovi pacchetti o la cattura su Linux con hardware reale.

[Fonte 1](https://github.com/appleforever11/orbit-switch/releases/tag/v2.0.1) · [Fonte 2](https://github.com/appleforever11/orbit-switch/commit/1dc388a612ef6c312ca5cc2ee75373dfc66ee883) · [Fonte 3](https://github.com/appleforever11/orbit-switch/commit/60d104b1ed1fe9d67c8fbac2b1af049e737df373)

## Aggiornamento del 1° gennaio 2027 — Orbit 2.1.0 Eclipse: connessione wireless e recupero

La release stabile 2.1.0, pubblicata il 1° gennaio alle 03:17 italiane, amplia la gestione della console con collegamento USB-C o Wi-Fi, controllo remoto con video e audio stereo, controller e touch, gestione file e ripristino delle installazioni interrotte. La documentazione indica pacchetti macOS e Linux; un commit successivo riguarda i feed di aggiornamento firmati per Mac Intel e Apple Silicon. Non tutte le funzionalità sono necessariamente disponibili su ogni piattaforma. Serve una console con kaiHEN e servizio Orbit compatibile; il firmware numerico non è indicato nel materiale di questa versione. Nessuna prova indipendente.

[Fonte 1](https://github.com/appleforever11/orbit-switch/releases/tag/v2.1.0) · [Fonte 2](https://github.com/appleforever11/orbit-switch/commit/5f5f1b87d1a085e50380558de8813cf3d14c651a)

## Aggiornamento del 1° gennaio 2027 — Orbit 2.1.1 mantiene i permessi delle sessioni desktop verificate

La release pubblicata il 1° gennaio alle 17:05 italiane riguarda il programma desktop: i componenti console sono invariati rispetto alla 2.1.0. Su macOS Orbit può ricordare le autorizzazioni estese per sessioni verificate di ChatGPT, ZCode e Claude Desktop, mentre i profili limitati restano tali. L'autorizzazione estesa comprende anche scritture sulla microSD e controllo remoto; concederla solo ad applicazioni fidate. L'autore dichiara una prova su Mac Apple Silicon e Switch 2, limitata alla verifica dei permessi e all'attivazione e rilascio del controllo, senza pressioni di pulsanti né scritture sulla scheda. L'API elenca pacchetti Mac Intel e ARM, Linux, due NRO e checksum; nessuna verifica indipendente dei binari. La modifica dei permessi non riguarda Linux.

[Release 2.1.1](https://github.com/appleforever11/orbit-switch/releases/tag/v2.1.1) · [Modifiche ai sorgenti](https://github.com/appleforever11/orbit-switch/commit/df76f5b797b8a65d9e1fa4de3093aefbce479b17)
