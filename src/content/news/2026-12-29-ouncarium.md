---
slug: "ouncarium"
title: "Android 17 gira dentro un homebrew per Switch 2 con Ouncarium"
description: "Ouncarium v54 avvia LineageOS 24 come applicazione di Horizon. Il touch funziona, ma per ora Android non riceve i comandi dei Joy-Con."
date: "2026-12-29"
category: homebrew
projects: ["ouncarium"]
sources: ["https://github.com/nyathea/ouncarium","https://github.com/nyathea/ouncarium/releases/tag/v54"]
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
