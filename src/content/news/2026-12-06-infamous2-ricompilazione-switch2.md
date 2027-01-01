---
slug: "infamous2-ricompilazione-switch2"
title: "inFAMOUS 2 su Switch 2: ricompilazione nativa dalla PS3"
description: "Il port sperimentale traduce il codice PowerPC in ARM64 e usa Vulkan, con 23–30 FPS dichiarati in portatile."
date: "2026-12-06"
category: porting
featured: false
projects: ["infamous2-switch2","infam2-ounce"]
sources: ["https://github.com/Bryce4643/infamous2-port-NX","https://github.com/4evry1/infamous2-port-NX","https://github.com/SamiEnazi/infamous2-port","https://github.com/GabrielDZN/Infam2-Ounce","https://github.com/GabrielDZN/Infam2-Ounce/releases/tag/v0.2.3","https://github.com/GabrielDZN/Infam2-Ounce/releases/tag/v0.2.4"]
cover: "images/covers/news/infamous2-ricompilazione-switch2.svg"
coverAlt: "inFAMOUS 2 su Switch 2 — Ricompilazione nativa PS3"
---

Il progetto pubblicato il 5 dicembre da Bryce4643 porta inFAMOUS 2 dalla PS3 a Switch 2 tramite ricompilazione statica, non attraverso un emulatore PS3 sulla console. Deriva dai precedenti port per PC e Switch 1.

## Come gira

Il codice PowerPC viene tradotto in C e compilato per ARM64; la grafica RSX viene adattata a Vulkan tramite OunceVK. L'autore dichiara 30 FPS nelle zone tranquille e circa 23 nelle strade affollate, che salgono a circa 25 con una build ottimizzata tramite profili di esecuzione (PGO). Nelle scene più pesanti il limite è soprattutto la CPU. La modalità dock non è stata testata e le misure non sono indipendenti.

## Cosa serve

Sono disponibili i sorgenti, non un gioco pronto da scaricare. Occorrono una propria copia PS3 USA PSN, un PC Windows o Linux con Docker, circa 60 GB liberi sul PC e 20 GB sulla microSD. Serve kaiHEN già funzionante; il firmware numerico non è dichiarato. Il progetto non dimostra un nuovo jailbreak.

La compilazione può richiedere ore. Il repository non distribuisce il gioco originale: ogni utente deve preparare la propria copia.

## Aggiornamento del 1° gennaio 2027 — Infam2-Ounce, beta pubblica del fork

GabrielDZN ha pubblicato un ramo distinto, **Infam2-Ounce**, derivato dal lavoro di Bryce4643 e dei port precedenti. Il 1° gennaio sono uscite la prima beta pubblica 0.2.3 (04:05 italiane) e la 0.2.4 (05:20), entrambe con un pacchetto di preparazione Windows, non con il gioco o un NRO pronto. Il codice parallelizza parte del lavoro della CPU, riduce gli oggetti lontani disegnati e aggiunge menu, VRR e backup dei salvataggi.

L'autore dichiara circa 50 FPS a 720p con alimentatore (fino a 60 nelle scene leggere), circa 40 FPS a 540p a batteria e 34 FPS medi in modalità Qualità sperimentale a 1080p con alimentatore. Sono misure su una sola console portatile, in parte su versioni precedenti e con una build ottimizzata; il dock TV non è stato provato. In precedenza la console dell'autore si è spenta due volte a 1080p: nella 0.2.4 è stata introdotta una protezione e una correzione della memoria, ma la causa non è dimostrata. La compilazione completa da zero su Windows pulito non è stata completata dall'autore.

Serve una propria copia PS3: è stato provato soltanto il disco USA BCUS98125. Il firmware esatto non è dichiarato; occorrono kaiHEN già attivo, circa 16 GB su microSD e 65 GB liberi sul PC per il preparatore Windows. Nessun test indipendente.

[Release 0.2.4](https://github.com/GabrielDZN/Infam2-Ounce/releases/tag/v0.2.4).
