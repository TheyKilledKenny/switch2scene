---
slug: "retro-online"
title: "Retro Online 1.0.1: una libreria retro con multiplayer e MTP"
description: "Frontend multiconsole per Switch 2 e Switch 1, con collegamento a Dolphin NX e trasferimenti USB."
date: "2026-12-30"
category: emulatori
projects: ["retro-online"]
sources: ["https://github.com/Badger-projects/Retro-Online","https://github.com/Badger-projects/Retro-Online/releases/tag/v1.0","https://github.com/Badger-projects/Retro-Online/releases/tag/v1.0.1","https://github.com/Badger-projects/Retro-Online/releases/tag/v1.1.0","https://github.com/Badger-projects/Retro-Online/commit/e72f5b052c57416a2fa937772c67dc8378bee251","https://github.com/Badger-projects/Retro-Online/commit/555c12293a56ffd1c0c7903782908d2755659547","https://github.com/Badger-projects/ACH-Sync/releases/tag/v1.0.0"]
cover: "images/covers/news/retro-online.svg"
coverAlt: "Retro Online — Libreria retro e multiplayer"
---

Retro Online è un'app non ufficiale che riunisce in un unico menu diversi emulatori, cioè programmi per riprodurre giochi di vecchie console. Offre una libreria di copertine, profili per sistema, salvataggi rapidi e controlli configurabili. Su Switch 2 richiede kaiHEN, l'ambiente che consente di avviare applicazioni non ufficiali, e il menu homebrew; su Switch 1 richiede Atmosphère e hbmenu. La versione 1.0.1 è stata pubblicata il 30 dicembre alle 00:00 italiane, dopo la prima release.

## Una libreria, più console

Il README elenca Game Boy, NES, SNES, GBA, Mega Drive, Master System, Game Gear, Virtual Boy, Saturn, Game & Watch e Pokémon Mini. Su Switch 2 si aggiunge Nintendo 64 con JIT di kaiHEN. I giochi GameCube compaiono nella libreria ma vengono avviati con Dolphin NX, che va installato separatamente. Non si tratta di un nuovo core GameCube.

Sono previsti multiplayer in rete per alcuni sistemi e Game Link, anche LDN per Game Boy e Game Boy Color. Il supporto varia a seconda del core; non tutte le funzioni sono disponibili per tutti i sistemi.

## Novità della 1.0.1

Il server MTP integrato espone anche la cartella Nintendo sulla microSD, permettendo di copiare le catture via USB. Il server FTP consente accesso anonimo: usarlo soltanto in una rete fidata. Le release ufficiali elencano NRO e ZIP separati per Switch 1 e Switch 2, oltre ai checksum. Non includono ROM, BIOS o copertine. Non abbiamo effettuato test indipendenti di prestazioni o compatibilità; il firmware numerico non è indicato.

[Repository](https://github.com/Badger-projects/Retro-Online) · [Release 1.0.1](https://github.com/Badger-projects/Retro-Online/releases/tag/v1.0.1)

## Aggiornamento del 2 gennaio 2027 — obiettivi anche senza Internet

La versione **1.1.0** di Retro Online è disponibile dal 2 gennaio alle 01:23 italiane. La novità principale riguarda RetroAchievements, un servizio che aggiunge obiettivi e traguardi ai giochi retro. Ora si possono sbloccare anche tenendo la console offline. Un programma separato per computer, **ACH Sync 1.0.0**, prepara i dati degli obiettivi e carica sul servizio quelli conquistati successivamente. Su Windows si può collegare la console via USB; su Linux si usa la microSD montata sul computer. Solo il PC necessita di Internet. Non occorre configurare un DNS particolare per questa funzione, ma ciò non costituisce una garanzia contro ban o altri rischi legati alle modifiche della console.

La release aggiunge inoltre il multiplayer locale fino a quattro giocatori per i sistemi compatibili, la visualizzazione a tutto schermo delle anteprime del riavvolgimento e il salvataggio di un'immagine quando si sblocca un obiettivo. Nintendo 64 è ora previsto anche nella build Switch 1. L'API GitHub elenca due NRO (applicazioni homebrew), due ZIP per le rispettive console e il file dei checksum. ACH Sync è stato pubblicato alle 01:30 italiane con EXE e ZIP per Windows e archivio di sorgenti per Linux. I pacchetti sono elencati, non scaricati o provati dalla redazione.

### Approfondimento tecnico

L'integrazione usa rcheevos 12.5 e la Connect API di RetroAchievements. La cache conserva login, set di obiettivi e sessioni per gioco; le richieste di assegnazione pendenti persistono localmente fino alla sincronizzazione. ACH Sync calcola gli hash dei giochi, prepara la cache e su Windows trasferisce via MTP USB soltanto i file modificati. Su Linux la modalità locale richiede Python 3 e Tkinter. Il token di connessione è conservato in chiaro nella configurazione di Retro Online: trattare i file di configurazione come dati riservati. La modalità hardcore disabilita salvataggi rapidi e riavvolgimento, ma il credito hardcore richiede l'approvazione del client da parte del servizio; non va dato per acquisito. Saturn, Game & Watch e il launcher esterno GameCube non sono ancora identificati per gli obiettivi. Il core Nintendo 64 della build Switch 1 usa il JIT di libnx, mentre Switch 2 usa quello di kaiHEN. Nessun firmware numerico o test indipendente su console è stato verificato per questa release.

[Release Retro Online 1.1.0](https://github.com/Badger-projects/Retro-Online/releases/tag/v1.1.0) · [ACH Sync 1.0.0](https://github.com/Badger-projects/ACH-Sync/releases/tag/v1.0.0) · [Sorgenti e changelog](https://github.com/Badger-projects/Retro-Online/commit/e72f5b052c57416a2fa937772c67dc8378bee251)
