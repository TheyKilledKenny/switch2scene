---
slug: "ouncedew-valley-stardew-mod-switch2"
title: "Stardew Valley con le mod su Switch 2: arriva OunceDew Valley"
description: "Il progetto esegue il codice .NET della versione macOS con SMAPI, senza emulare un PC."
date: "2026-12-07"
category: porting
featured: false
projects: ["ouncedew-valley"]
sources: ["https://github.com/DylanStrine/OunceDew-Valley","https://github.com/DylanStrine/OunceDew-Valley/releases/tag/runtime-4a4f57de36c94cd5","https://github.com/asuasu/ounce-the-spire-2"]
cover: "images/covers/news/ouncedew-valley-stardew-mod-switch2.svg"
coverAlt: "Stardew Valley con le mod — OunceDew Valley"
---

La fattoria di Stardew Valley incontra la scena homebrew di Switch 2. Il repository OunceDew Valley, creato il 5 dicembre da DylanStrine, punta a eseguire la versione Steam per macOS del gioco con il supporto alle mod di SMAPI. Il 6 dicembre è stato pubblicato il runtime precompilato.

## Non è un emulatore

Il codice .NET del gioco gira su una versione adattata di CoreCLR 9, derivata dal lavoro di ounce-the-spire-2. Un host nativo gestisce la compatibilità con la console; SMAPI 4.5.2 permette di caricare mod come su PC. L'autore indica test con Stardew Valley 1.6.15, Content Patcher, Stardew Valley Expanded e Ridgeside Village, oltre ad altri componenti. Non significa che ogni mod sia compatibile: quelle con librerie native o dipendenze da Steam e dalla rete incontrano limitazioni.

## Controlli e prestazioni

Sono documentati Joy-Con, Pro Controller, touchscreen e tastiera e mouse USB. Le opzioni sperimentali includono rendering 4K in dock e refresh a 120 Hz in portatile: il gioco continua a funzionare a 60 fps, non a 120. Con mod pesanti possono comparire scatti o pause, e una mod difettosa può far terminare il gioco. Le funzioni Steam, compreso il multiplayer Steam, non funzionano. I risultati sono dichiarati dall'autore, non verificati indipendentemente.

## Cosa serve

Il progetto richiede un Mac con Docker Desktop, una propria copia Steam macOS del gioco e una Switch 2 con kaiHEN funzionante. Lo sviluppo è avvenuto sul firmware **23.0.1**; non è una conferma di compatibilità con altri firmware. Il download pubblicato contiene solo il runtime, non il gioco: il pacchetto giocabile deve essere preparato localmente dalla propria copia. È consigliabile conservare un backup dei salvataggi prima degli aggiornamenti.
