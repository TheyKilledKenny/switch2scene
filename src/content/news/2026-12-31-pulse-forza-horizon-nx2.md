---
slug: "pulse-forza-horizon-nx2"
title: "Pulse: Forza Horizon su Switch 2 sfiora i 30 FPS nei test interni"
description: "Due sessioni a 720p mostrano meno scatti con la cache Vulkan. Pulse Builder T110 RC1 resta in preparazione, senza build pubblica."
date: "2026-12-31"
category: porting
projects: ["pulse-forza-horizon-nx2"]
sources: ["https://github.com/mideco-tech/pulse","https://github.com/mideco-tech/pulse/commit/fb94349de49ee59a27fd1d66b145c3c9dd5d5ddb","https://github.com/mideco-tech/pulse/blob/fb94349de49ee59a27fd1d66b145c3c9dd5d5ddb/docs/testing.md"]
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
