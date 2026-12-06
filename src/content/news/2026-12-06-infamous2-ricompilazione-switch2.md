---
slug: "infamous2-ricompilazione-switch2"
title: "inFAMOUS 2 su Switch 2: ricompilazione nativa dalla PS3"
description: "Il port sperimentale traduce il codice PowerPC in ARM64 e usa Vulkan, con 23–30 FPS dichiarati in portatile."
date: "2026-12-06"
category: porting
featured: false
projects: ["infamous2-switch2"]
sources: ["https://github.com/Bryce4643/infamous2-port-NX","https://github.com/4evry1/infamous2-port-NX","https://github.com/SamiEnazi/infamous2-port"]
cover: "images/covers/news/infamous2-ricompilazione-switch2.svg"
coverAlt: "inFAMOUS 2 su Switch 2 — Ricompilazione nativa PS3"
---

Il progetto pubblicato il 5 dicembre da Bryce4643 porta inFAMOUS 2 dalla PS3 a Switch 2 tramite ricompilazione statica, non attraverso un emulatore PS3 sulla console. Deriva dai precedenti port per PC e Switch 1.

## Come gira

Il codice PowerPC viene tradotto in C e compilato per ARM64; la grafica RSX viene adattata a Vulkan tramite OunceVK. L'autore dichiara 30 FPS nelle zone tranquille e circa 23 nelle strade affollate, che salgono a circa 25 con una build ottimizzata tramite profili di esecuzione (PGO). Nelle scene più pesanti il limite è soprattutto la CPU. La modalità dock non è stata testata e le misure non sono indipendenti.

## Cosa serve

Sono disponibili i sorgenti, non un gioco pronto da scaricare. Occorrono una propria copia PS3 USA PSN, un PC Windows o Linux con Docker, circa 60 GB liberi sul PC e 20 GB sulla microSD. Serve kaiHEN già funzionante; il firmware numerico non è dichiarato. Il progetto non dimostra un nuovo jailbreak.

La compilazione può richiedere ore. Il repository non distribuisce il gioco originale: ogni utente deve preparare la propria copia.
