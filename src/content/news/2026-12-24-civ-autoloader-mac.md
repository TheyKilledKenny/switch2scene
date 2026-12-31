---
slug: "civ-autoloader-mac"
title: "Civ-Autoloader, una nuova interfaccia per chi usa il Mac"
description: "Il progetto indipendente di narakai riunisce in una finestra di macOS le operazioni di preparazione della scheda ESP32-S3 e della microSD per chi usa Civ-Autoloader."
date: "2026-12-24"
category: pc-accessori
projects: ["civ-autoloader-mac"]
sources: ["https://github.com/narakai/civ-autoloader-kaihen-flasher-mac","https://github.com/narakai/civ-autoloader-kaihen-flasher-mac/commit/6e999f4b0a1f19c96eff8dce5eec4e5e49570112"]
cover: "images/covers/news/civ-autoloader-mac.svg"
coverAlt: "Mac Flasher — Civ-Autoloader su macOS"
---

Il progetto indipendente di narakai riunisce in una finestra di macOS le operazioni di preparazione della scheda ESP32-S3 e della microSD per chi usa Civ-Autoloader.

## Civ-Autoloader su macOS

L’app è scritta in Python con Tkinter. La distinzione fra interfaccia e componenti è importante per capire gli aggiornamenti. Il programma scarica separatamente i file pubblicati dai progetti originali, quindi la versione dell’app per Mac da sola non identifica quella dei componenti.

## Che cosa serve

Il progetto riguarda macOS e la variante per ESP32-S3. Per kaiHEN il firmware di riferimento resta 23.0.1.

Il programma non aggiunge supporto a nuovi firmware. L’autore segnala che l’app non è firmata con un certificato Apple a pagamento. Non abbiamo verificato il pacchetto binario.

[Documentazione del progetto](https://github.com/narakai/civ-autoloader-kaihen-flasher-mac)

## Aggiornamento del 31 dicembre 2026 — Correzioni al flashing e ai download su Mac

Il commit del 31 dicembre corregge problemi riscontrati dall'autore su hardware reale: il rilevamento della scheda ESP32-S3 nell'app impacchettata diventa più rapido, il ripristino della scheda durante il flashing viene adattato alle porte USB-Serial/JTAG problematiche e i download incompleti vengono respinti confrontando la dimensione con quella pubblicata da GitHub. Migliorano anche la gestione della cache e il riconoscimento del nuovo nome del pacchetto kaiHEN 1.0.0. Non è un nuovo exploit né una nuova compatibilità firmware. Le correzioni sono nei sorgenti; una nuova immagine DMG non è stata verificata.

[Fonte originale 1](https://github.com/narakai/civ-autoloader-kaihen-flasher-mac/commit/6e999f4b0a1f19c96eff8dce5eec4e5e49570112)
