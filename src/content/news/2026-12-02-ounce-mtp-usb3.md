---
slug: "ounce-mtp-usb3"
title: "ounce-mtp: trasferimenti USB oltre 100 MiB/s su Switch 2"
description: "Una nuova applicazione MTP permette di gestire la microSD da computer senza rimuoverla dalla console."
date: "2026-12-02"
category: homebrew
featured: false
projects: ["ounce-mtp"]
sources: ["https://github.com/asuasu/ounce-mtp","https://github.com/asuasu/ounce-mtp/releases/tag/0.0.1","https://github.com/asuasu/ounce-mtp/releases/tag/0.0.2","https://github.com/asuasu/ounce-mtp/releases/tag/0.0.3","https://github.com/asuasu/ounce-mtp/releases/tag/0.0.4","https://github.com/asuasu/ounce-mtp/releases/tag/0.0.5"]
cover: "images/covers/news/ounce-mtp-usb3.svg"
coverAlt: "ounce-mtp Salvataggi via USB — Gestione diretta da computer"
---

Il 2 dicembre asuasu ha pubblicato ounce-mtp 0.0.1: un server MTP nativo per Switch 2 con kaiHEN. Il computer può accedere ai file della microSD come avviene normalmente con uno smartphone Android.

## ⚡ Quanto è veloce?

Nei test dell'autore su hardware reale con macOS e libmtp, via USB 3:

- Download: circa 105–116 MiB/s.
- Upload: circa 100–103 MiB/s, oppure 91–96 MiB/s per i file da almeno 4 GiB.
- Via USB 2: circa 25–26 MiB/s in entrambe le direzioni.

Sono misure di singoli file, non prestazioni garantite per ogni scheda o computer. I file grandi richiedono exFAT; l'autore ha verificato anche trasferimenti da 5 GiB con confronto dei dati ricevuti.

Oltre ai trasferimenti, si possono creare cartelle, rinominare, spostare e cancellare file. La cartella Nintendo viene nascosta e protetta. Al momento i nomi non ASCII sono rifiutati, si può effettuare un solo trasferimento per volta e Windows e Linux non erano ancora stati testati al momento della prima release.

La release contiene già il file NRO. Per chi sposta frequentemente grandi quantità di dati, è una novità particolarmente interessante.

**Aggiornamento del 10 dicembre 2026:** le release del 3 dicembre 0.0.2 e 0.0.3 migliorano i trasferimenti USB su Windows. La 0.0.2 aggiunge metodi ObjectPropList e una barra di stato; la 0.0.3 corregge gli upload di grandi dimensioni su Windows, attende i client in pausa e permette di interrompere un trasferimento. L'autore dichiara circa 100 MB/s per i file grandi via USB 3.0 nella 0.0.2: misura non indipendente. Non confondere questo progetto con OunceMTP di venustrikes.

## Aggiornamento del 12 dicembre — anche i salvataggi via USB

Il README attuale documenta una modalità dedicata ai salvataggi, separata dalla normale navigazione della microSD. I file sono organizzati per gioco e utente, con accesso anche ai salvataggi condivisi e alle cache. Si possono copiare, sostituire, rinominare e cancellare singoli file; le modifiche vengono registrate immediatamente. È possibile anche creare cache sulla SD. La cartella Nintendo resta protetta nella modalità normale.

Prima di modificare un salvataggio, conservatene una copia e chiudete il gioco: una modifica errata può compromettere i progressi. L'autore riferisce inoltre test con Esplora file di Windows via USB 3, con download fino a 25 GB e upload fino a 6 GB a circa 105 MiB/s. Linux non è ancora testato. Il firmware preciso non è indicato e non è verificato che le nuove funzioni siano incluse nella release 0.0.3: sono documentate nei sorgenti attuali.

## Aggiornamento del 12 dicembre 2026

La release 0.0.4 del 12 dicembre rende disponibile il NRO con gestione dei salvataggi e delle cache descritta sopra. Effettuare backup prima delle modifiche; Linux e firmware specifico non confermati.

[Release e download](https://github.com/asuasu/ounce-mtp/releases/tag/0.0.4).

## Aggiornamento del 27 dicembre 2026 — Meno attese quando si copiano cartelle piene di file

La 0.0.5 del 27 dicembre migliora il trasferimento di molti file piccoli via USB. È il caso di una cartella con centinaia di configurazioni o immagini, dove il tempo richiesto da ogni singola operazione si accumula.

La nota di rilascio non quantifica il guadagno. Il risultato non permette di prevedere un aumento analogo nella copia di un singolo archivio di grandi dimensioni.

[Fonte 1](https://github.com/asuasu/ounce-mtp/releases/tag/0.0.5)
