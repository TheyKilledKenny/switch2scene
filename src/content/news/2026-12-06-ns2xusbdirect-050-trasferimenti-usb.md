---
slug: "ns2xusbdirect-050-trasferimenti-usb"
title: "NS2xUSBDirect: trasferimenti USB 3 oltre 100 MiB/s nei test dell'autore"
description: "La release candidate 0.5.0-RC1 migliora la copia diretta dei file e il recupero della connessione MTP."
date: "2026-12-06"
category: homebrew
featured: true
projects: ["ns2xusbdirect"]
sources: ["https://github.com/blueshockz47/NS2xUSBDirect/releases/tag/v0.5.0-RC1","https://github.com/blueshockz47/NS2xUSBDirect/releases/tag/v0.4.0-rc14","https://github.com/blueshockz47/NS2xUSBDirect"]
cover: "images/covers/news/ns2xusbdirect-050-trasferimenti-usb.svg"
coverAlt: "NS2xUSBDirect — Trasferimenti USB SuperSpeed"
---

NS2xUSBDirect è uno strumento autonomo di blueshockz47 dedicato al trasferimento dei file tra PC e microSD della Switch 2 via USB-C. Non va confuso con NS2xZilla, che integra una funzione USBDirect all'interno di un file manager più ampio.

Tra il 4 e il 5 dicembre il progetto è passato dalla serie 0.4.0 alla release candidate **0.5.0-RC1**, con miglioramenti al protocollo MTP e alle scritture sulla scheda.

## Quanto può essere veloce?

Nelle note della release l'autore riferisce una copia di 76,37 GiB, completata in 12 minuti e 10 secondi, a una media di **107,2 MiB/s** usando la build di laboratorio E5 e una connessione USB 3 SuperSpeed. RC1 adotta la stessa configurazione di trasferimento. È un risultato su un singolo setup, non una velocità garantita: scheda, PC e cavo fanno la differenza.

La release aumenta le dimensioni dei blocchi utilizzati per i trasferimenti USB 3 e mantiene il percorso USB 2 per i dispositivi più lenti.

## Recupero degli errori

Se una copia interrotta blocca la connessione, il programma cerca di riconnettersi automaticamente; il test su Windows è avvenuto senza scollegare il cavo. La copia interrotta, però, non riprende dal punto precedente. L'interfaccia mostra avanzamento, velocità e tempo residuo quando disponibili.

L'applicazione richiede kaiHEN, un computer con supporto MTP e un cavo dati adatto. Il test SuperSpeed usa la porta USB-C inferiore della console non inserita nel dock. Non serve un programma companion dedicato su Windows.

Il trasferimento riguarda i file della microSD, non l'avvio di giochi via PC, la scrittura della NAND o l'installazione di titoli. La versione rimane una release candidate.
