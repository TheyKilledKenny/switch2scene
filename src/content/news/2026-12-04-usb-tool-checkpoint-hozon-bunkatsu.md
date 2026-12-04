---
slug: "usb-tool-checkpoint-hozon-bunkatsu"
title: "File e salvataggi: USB Tool, Checkpoint, Hozon e Bunkatsu"
description: "Dalla copia USB senza rete alla gestione dei salvataggi e dei file FAT32."
date: "2026-12-04"
category: homebrew
featured: false
projects: ["usb-tool","checkpoint","hozon","ounce-mtp","bunkatsu"]
sources: ["https://github.com/ignotusbucius/usbtool-ns2/releases/tag/v5.4.0","https://github.com/wowilookgood/Checkpoint/releases/tag/v5.3.0-switch2-2","https://github.com/theOcarinaGuy/hozon-switch2/releases/tag/v0.2.4","https://github.com/theOcarinaGuy/bunkatsu","https://github.com/asuasu/ounce-mtp/commit/a191f0f402a2965d985de505e451e7ddd86d4e6c"]
---

USB Tool 5.4.0 permette di trasferire file fra microSD e unità USB, con rinomina, creazione cartelle, spostamento interno, verifica dimensione e SHA-256. Non è un loader USB; sono supportate unità FAT32/exFAT, con limitazioni.

Checkpoint 5.3.0-switch2-2 (2 dicembre) gestisce anche i salvataggi Seedsow con directory profondamente annidate. Il ripristino sostituisce il salvataggio precedente: è necessario conservarne una copia separata.

Hozon 0.2.4 corregge percorsi e comandi FTP, senza cambiare il motore di sincronizzazione. Ounce-MTP ha ricevuto una correzione dei descrittori USB il 3 dicembre.

Bunkatsu, invece, è uno strumento PC per suddividere file grandi destinati a FAT32 e verificarne l'integrità; il codice è disponibile, senza release pubblica confermata.
