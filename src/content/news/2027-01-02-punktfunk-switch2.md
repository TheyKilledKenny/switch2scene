---
slug: "punktfunk-switch2"
title: "Punktfunk 1.6.0: streaming dal PC su Switch 2 con trackpad"
description: "Il client sperimentale si adegua al server 1.0 e aggiunge il controllo del puntatore e nuove opzioni audio. Test sulla console ancora necessari."
date: "2027-01-02"
category: homebrew
featured: false
projects: ["punktfunk-switch2"]
sources: ["https://github.com/d0vere/punktfunk-client-switch2/releases/tag/v1.6.0","https://github.com/d0vere/punktfunk-client-switch2/blob/b2736cd8c5ccb46bd9aba635598800cb7aaa7f90/switch2/UPSTREAM_20270102.md"]
cover: "images/covers/news/punktfunk-switch2.svg"
coverAlt: "Punktfunk Switch 2 — Streaming PC e controllo touch"
---

Punktfunk Switch 2 è un'app non ufficiale per ricevere sulla console le immagini e l'audio di un computer e controllarlo a distanza. La versione 1.6.0 del ramo Switch 2 è stata pubblicata il 2 gennaio alle 15:15 italiane. Introduce una modalità trackpad per muovere il puntatore con il touch screen, la possibilità di lasciare l'audio attivo anche sul PC e nuove scorciatoie per la tastiera a schermo.

Occorre kaiHEN, l'ambiente per eseguire app non ufficiali, e un PC con il server Punktfunk 1.0 sulla stessa rete. Chi proviene dalla versione 0.47 deve conservare una copia dei dati e associare nuovamente il dispositivo. Non è un emulatore: i giochi e i programmi continuano a girare sul computer. Il firmware esatto non è specificato e la nuova build è sperimentale.

## Approfondimento tecnico

Il client deriva dal ramo Switch 1.6.0 e integra il core Punktfunk 1.0.0. L'adattamento usa libounce e OunceVK per Switch 2, con video H.264 e AV1 a 8 bit SDR; è stata rimossa la conversione HDR sperimentale. La migrazione usa credenziali dispositivo ML-DSA-87. La documentazione separa i controlli di compilazione dalle prove fisiche ancora necessarie: associazione, input, audio, codec a 60 Hz, eventuali modalità 120 Hz, sospensione e ripresa. Una build precedente aveva mostrato uno schermo nero.

La release elenca NRO, ELF, checksum e avvisi delle licenze; i file non sono stati collaudati dalla redazione. Nessuna nuova misurazione di prestazioni su console è dichiarata nelle note tecniche.

[Release originale](https://github.com/d0vere/punktfunk-client-switch2/releases/tag/v1.6.0) · [Documentazione originale](https://github.com/d0vere/punktfunk-client-switch2/blob/b2736cd8c5ccb46bd9aba635598800cb7aaa7f90/switch2/UPSTREAM_20270102.md)
