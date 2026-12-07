---
slug: "ouncedew-valley-stardew-mod-switch2"
title: "Stardew Valley con le mod su Switch 2: arriva OunceDew Valley"
description: "Il progetto esegue il codice .NET della versione macOS con SMAPI, senza emulare un PC."
date: "2026-12-07"
category: porting
featured: false
projects: ["ouncedew-valley"]
sources: ["https://github.com/DylanStrine/OunceDew-Valley","https://github.com/DylanStrine/OunceDew-Valley/releases/tag/runtime-4a4f57de36c94cd5","https://github.com/asuasu/ounce-the-spire-2","https://github.com/DylanStrine/OunceDew-Valley/commit/38a26010b8380f2601be6b73b08e662b15b906c9"]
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

## Aggiornamento — 7 dicembre 2026

Il nuovo commit interviene sul salvataggio a fine giornata: corregge la sostituzione dei file esistenti e il recupero della memoria da parte del runtime .NET. Aggiunge la compattazione della memoria quando necessario, il salto dell'introduzione per le nuove partite e una barra di avanzamento durante il caricamento. La lettura anticipata dei file e la cache delle DLL delle mod mirano a ridurre i tempi soprattutto dagli avvii successivi al primo.

La modalità 4K in dock, ancora sperimentale, ora usa buffer grafici alla risoluzione effettiva e può essere selezionata dalle opzioni con SwitchTweaks e SMAPI. Non significa che la grafica originale acquisti nuovi dettagli. Le modifiche sono documentate nei sorgenti: non abbiamo conferma indipendente dei tempi di caricamento, della stabilità dei salvataggi o di un nuovo pacchetto binario.
