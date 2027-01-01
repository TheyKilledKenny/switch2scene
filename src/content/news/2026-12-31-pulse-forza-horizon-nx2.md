---
slug: "pulse-forza-horizon-nx2"
title: "Pulse: Forza Horizon su Switch 2 sfiora i 30 FPS nei test interni"
description: "Due sessioni a 720p mostrano meno scatti con la cache Vulkan. Pulse Builder T110 RC1 resta in preparazione, senza build pubblica."
date: "2026-12-31"
category: porting
projects: ["pulse-forza-horizon-nx2"]
sources: ["https://github.com/mideco-tech/pulse","https://github.com/mideco-tech/pulse/commit/fb94349de49ee59a27fd1d66b145c3c9dd5d5ddb","https://github.com/mideco-tech/pulse/blob/fb94349de49ee59a27fd1d66b145c3c9dd5d5ddb/docs/testing.md","https://github.com/mideco-tech/pulse/releases/tag/t110-rc2a","https://github.com/mideco-tech/pulse/commit/0d44753dd846c0e295a553fecd3cc325a6832615","https://github.com/mideco-tech/pulse/blob/main/docs/testing.md"]
cover: "images/covers/news/pulse-forza-horizon-nx2.svg"
coverAlt: "Pulse: Forza Horizon — Test interni a 720p"
---

Il progetto indipendente **Pulse** di MiDeCo punta a far girare una versione compilata localmente di Forza Horizon (2012) su Nintendo Switch 2. Il 31 dicembre la documentazione della build sperimentale T110 ha chiarito requisiti e stato di Pulse Builder: non è ancora una release pubblica.

## Quasi 30 FPS, soprattutto meno scatti

Due sessioni interne sulla stessa Switch 2, alimentata a batteria, a 720p con Vulkan, Boost Auto e frame generation disattivata, hanno registrato rispettivamente 29,57 e 29,80 FPS medi. La seconda sessione sfruttava la cache delle pipeline accumulata durante le prove. Gli intervalli fra frame di almeno 48 ms sono scesi da 5,28 a 0,72 ogni mille fotogrammi; il tempo complessivo di attesa per la creazione delle pipeline durante la guida è passato da 1.720 a 23 ms.

Il risultato riguarda una singola console e due percorrenze di durata diversa, non un benchmark indipendente o una garanzia di 30 FPS in tutte le situazioni. Il firmware utilizzato non è indicato. Sono documentati profili 720p e 1080p, ma queste misure riguardano soltanto il primo.

## Builder ancora in preparazione

Il team sta provando T110 RC1 su Windows, macOS e Linux. La sola cartella del gioco non basta: sono richiesti sorgenti C++ compatibili già generati e file locali degli effetti grafici. La frame generation facoltativa richiede un componente con licenza separata. Il repository offre la documentazione e i risultati delle prove, non un eseguibile o i dati del gioco; non è disponibile una release scaricabile verificata.

Pulse va distinto dagli altri progetti per Forza Horizon: le misure pubblicate da MiDeCo non dimostrano prestazioni del fork FH1-nx2. Nessun test indipendente è stato effettuato.

[Repository e sorgenti](https://github.com/mideco-tech/pulse) · [Documentazione dei test](https://github.com/mideco-tech/pulse/blob/fb94349de49ee59a27fd1d66b145c3c9dd5d5ddb/docs/testing.md) · [Aggiornamento T110 RC1](https://github.com/mideco-tech/pulse/commit/fb94349de49ee59a27fd1d66b145c3c9dd5d5ddb)

## Aggiornamento del 1° gennaio 2027 — Il builder entra in test pubblico

La prerelease T110 RC2a è stata pubblicata il 31 dicembre alle 15:02 italiane con un archivio ZIP del builder, non un gioco pronto. Corregge un errore che poteva lasciare lo schermo nero dopo il caricamento. Nel test dichiarato dall'autore su Switch 2 a batteria, 720p, Boost Max, cache già presente e frame generation disattivata, la guida ha raggiunto 29,91 FPS medi (1.080 frame in 36,11 secondi). È una prova breve, non indipendente, che non copre la mappa a 1080p o sessioni lunghe. La compilazione è stata provata su Windows; macOS e Linux restano da confermare. Occorrono i propri file di gioco e sorgenti C++ compatibili; nessun NRO del gioco viene distribuito.

[Fonte 1](https://github.com/mideco-tech/pulse/releases/tag/t110-rc2a) · [Fonte 2](https://github.com/mideco-tech/pulse/commit/0d44753dd846c0e295a553fecd3cc325a6832615) · [Fonte 3](https://github.com/mideco-tech/pulse/blob/main/docs/testing.md)
