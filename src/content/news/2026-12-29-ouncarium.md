---
slug: "ouncarium"
title: "Android 17 gira dentro un homebrew per Switch 2 con Ouncarium"
description: "Ouncarium v54 avvia LineageOS 24 come applicazione di Horizon. Il touch funziona, ma per ora Android non riceve i comandi dei Joy-Con."
date: "2026-12-29"
category: homebrew
projects: ["ouncarium"]
sources: ["https://github.com/nyathea/ouncarium","https://github.com/nyathea/ouncarium/releases/tag/v54","https://github.com/nyathea/ouncarium/releases/tag/v20261229-test8","https://github.com/nyathea/ouncarium/commit/3449b88e09dc661d26024e7717096740c486716a","https://github.com/nyathea/ouncarium/commit/94860428171213eced0b1167c90749089c820c66","https://github.com/nyathea/ouncarium/commit/dfd4cb2b3e7319b5a48b217a0d44e93ed90294bd"]
cover: "images/covers/news/ouncarium.svg"
coverAlt: "Ouncarium — LineageOS sul touch screen"
---

Ouncarium v54 avvia LineageOS 24 come applicazione di Horizon. Il touch funziona, ma per ora Android non riceve i comandi dei Joy-Con.

## LineageOS sul touch screen

Il progetto di nyathea adatta Kernarium alla console. Il kernel Linux gira dentro il programma, mentre il motore CPU gestisce via software gli indirizzi di memoria. Per disegnare la schermata Android usa la GPU della console con Vulkan e OpenGL ES 3.2. L’autore indica circa 32 secondi per arrivare al sistema operativo.

## Requisiti e limiti

Servono kaiHEN, 11 GB liberi sulla microSD e una connessione per il download iniziale di circa 1,2 GB. Le app devono supportare ARM a 64 bit.

Sono disponibili audio e rete IPv4. Mancano servizi Google, Bluetooth, tastiera USB e controlli fisici. L’autore segnala rallentamenti e difetti grafici. Il tempo di avvio non è stato verificato dalla redazione.

[Documentazione](https://github.com/nyathea/ouncarium) · [Versione v54](https://github.com/nyathea/ouncarium/releases/tag/v54)

## Aggiornamento del 29 dicembre 2026 — Una build di prova per le app più grandi

La prerelease v20261229-test8 è stata pubblicata il 29 dicembre alle 18:46 UTC con un NRO. I commit della serie di test aumentano da 64 a 128 MiB il limite temporaneo durante la conversione del codice di alcune librerie Android di grandi dimensioni; il limite del codice che rimane caricato non cambia. Altre modifiche riducono le attese legate alla liberazione della memoria grafica e prevedono un download distinto delle librerie Android aggiornate. Non sono disponibili misure di velocità o prove che i giochi precedentemente incompatibili funzionino. La v54 rimane l'ultima release non marcata come prerelease.

[Fonte 1](https://github.com/nyathea/ouncarium/releases/tag/v20261229-test8) · [Fonte 2](https://github.com/nyathea/ouncarium/commit/3449b88e09dc661d26024e7717096740c486716a) · [Fonte 3](https://github.com/nyathea/ouncarium/commit/94860428171213eced0b1167c90749089c820c66) · [Fonte 4](https://github.com/nyathea/ouncarium/commit/dfd4cb2b3e7319b5a48b217a0d44e93ed90294bd)
