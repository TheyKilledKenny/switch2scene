---
slug: "advanced-warfare-switch2"
title: "Advanced Warfare su Switch 2: la ricompilazione nativa punta ai 60 fps"
description: "aw-nx2 adatta il codice Xbox 360 a Switch 2 con XenonRecomp, Vulkan e un runtime dedicato."
date: "2026-12-09"
category: porting
featured: false
projects: ["advanced-warfare-switch2"]
sources: ["https://github.com/yassinsolim/aw-nx/blob/main/README-switch2.md", "https://github.com/yassinsolim/aw-nx", "https://github.com/HDErick/aw-nx2/commit/7df6bdea7cf7b20a77e56b50dc36bc6a8f68f22e"]
cover: "images/covers/news/advanced-warfare-switch2.svg"
coverAlt: "Advanced Warfare su Switch 2 — Ricompilazione nativa Xbox 360"
---

Call of Duty: Advanced Warfare entra nella scena delle ricompilazioni native per Switch 2. La documentazione di aw-nx2 descrive un adattamento del progetto aw-nx, con campagna, multiplayer ed Exo Zombies compilati a partire dai propri dischi Xbox 360.

## Dal PowerPC all'ARM64

Il progetto usa XenonRecomp per trasformare il codice Xbox 360 in C++, poi compilato per il processore Cortex-A78C. Un runtime dedicato gestisce memoria, servizi e grafica; il renderer usa Vulkan attraverso NVK di Mesa. L'adattamento è necessario perché i servizi disponibili in kaiHEN differiscono da quelli di Atmosphère sulla prima Switch.

## Prestazioni e disponibilità

Il README dedicato a Switch 2 riferisce prove di novembre 2026: campagna ed Exo Zombies avviabili e giocabili, circa 59,5 fps anche con l'impostazione 1080p. Sono misure dichiarate dagli sviluppatori, non benchmark indipendenti. Il primo avvio può richiedere tempo per la compilazione degli shader. Non è confermata la piena compatibilità di tutte le modalità o un firmware numerico preciso.

La compilazione documentata avviene su Windows con devkitPro, ounce-devkit, LLVM e Mesa SDK. Occorrono i propri dischi e, per Exo Zombies, gli aggiornamenti e i contenuti aggiuntivi pertinenti. Non risulta una release binaria specifica per Switch 2: le release aw-nx per la prima Switch non vanno confuse con aw-nx2. Non condividete gli eseguibili generati, che contengono codice del gioco.

[Documentazione originale Switch 2](https://github.com/yassinsolim/aw-nx/blob/main/README-switch2.md).

## Aggiornamento del 24 dicembre 2026 — Il fork di HDErick prova a ridurre il lavoro della GPU

La modifica del 24 dicembre separa la risoluzione della scena 3D da quella finale. Il gioco disegna la scena a 1280 × 720 e FSR 1 la ingrandisce a 1080p. Lo sviluppatore precisa che questa configurazione è ancora da provare sulla console. Le prestazioni delle build precedenti non misurano il risultato di questa modifica.

[Fonte 1](https://github.com/HDErick/aw-nx2/commit/7df6bdea7cf7b20a77e56b50dc36bc6a8f68f22e)
