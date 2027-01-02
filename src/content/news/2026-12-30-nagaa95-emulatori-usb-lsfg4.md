---
slug: "nagaa95-emulatori-usb-lsfg4"
title: "Dolphin, Cemu e Vita3K: USB e LSFG 4 per gli emulatori su Switch 2"
description: "Tre release di NaGaa95 aggiornano Mesa e introducono dischi USB e generazione di fotogrammi LSFG 4; DraStic segue nei sorgenti."
date: "2026-12-30"
category: emulatori
projects: ["dolphin-nagaa-nx","cemu-nagaa-nx","vita3k-nagaa-nx","drasticds-nx"]
sources: ["https://github.com/NaGaa95/dolphin-nx/releases/tag/1.2.6","https://github.com/NaGaa95/Cemu-nx/releases/tag/1.3.7","https://github.com/NaGaa95/Vita3K-nx/releases/tag/1.5.3","https://github.com/NaGaa95/DrasticDS_nx/commit/784f3c4ab7ca408275c8dc93122ad52dcd3ec872","https://github.com/NaGaa95/Vita3K-nx/commit/9a24aeab62e570e78d03bf817b7828953134fed7","https://github.com/NaGaa95/Cemu-nx/releases/tag/1.3.8","https://github.com/NaGaa95/dolphin-nx/releases/tag/1.2.7"]
cover: "images/covers/news/nagaa95-emulatori-usb-lsfg4.svg"
coverAlt: "Dolphin, Cemu e Vita3K — USB e LSFG 4"
---

Dolphin, Cemu e Vita3K sono emulatori rispettivamente di GameCube/Wii, Wii U e PlayStation Vita, programmi per riprodurre giochi di altre console. Il 30 dicembre NaGaa95 ha pubblicato tre aggiornamenti dei suoi fork per Switch e Switch 2. Sono progetti distinti dai port Dolphin-NX2 e Cemu-NX2 NAS di altri sviluppatori. Le note originali indicano Mesa 26.3.3 per Horizon SDK, il modello di generazione di fotogrammi LSFG 4 (richiede Lossless Scaling 3.3 o successivo) e dischi USB su Switch 2, nei formati FAT32, exFAT e NTFS.

## Le tre release

- **[Dolphin-nx 1.2.6](https://github.com/NaGaa95/dolphin-nx/releases/tag/1.2.6):** correzioni alla compilazione degli shader, alla memoria delle texture e all'audio. CPU Boost per gioco ora disattivato di default.
- **[Cemu-nx 1.3.7](https://github.com/NaGaa95/Cemu-nx/releases/tag/1.3.7):** risolti errori di memoria host su Switch 2, blocchi casuali e crash legati alle texture. Le cache shader vengono ricostruite e i vecchi pacchetti shader vanno riscaricati.
- **[Vita3K-nx 1.5.3](https://github.com/NaGaa95/Vita3K-nx/releases/tag/1.5.3):** nuovo installer, decodifica video hardware disattivata di default, minore carico CPU e correzioni ai salvataggi e alla grafica.

## DraStic segue nei sorgenti

La [modifica LSFG del 30 dicembre](https://github.com/NaGaa95/DrasticDS_nx/commit/784f3c4ab7ca408275c8dc93122ad52dcd3ec872) introduce il modello 4 anche in DraSticDS_nx; la release pubblica consultata rimane la 1.3.3. Non confondiamo il commit con un nuovo pacchetto disponibile.

## Requisiti e limiti

Cemu e Vita3K documentano esplicitamente kaiHEN per Switch 2. Le note non indicano un firmware minimo preciso. I file dei giochi e gli eventuali componenti richiesti devono provenire dalle proprie copie. La generazione di fotogrammi non equivale a maggiore velocità di emulazione. Le tre release sono confermate anche nei metadati ufficiali: ciascuna elenca un NRO per Switch 2 e uno per la prima Switch. Non abbiamo scaricato o provato i binari su console.

## Aggiornamento del 31 dicembre 2026 — Vita3K cambia il renderer predefinito nei sorgenti

Una modifica successiva alle note della 1.5.3 imposta Drako3D come scelta iniziale su Switch 2, al posto di Vulkan. Il codice conserva le impostazioni grafiche già selezionate dall'utente. Non è confermato che la modifica faccia parte del NRO della 1.5.3 né un vantaggio prestazionale misurato.

[Fonte 1](https://github.com/NaGaa95/Vita3K-nx/commit/9a24aeab62e570e78d03bf817b7828953134fed7)

## Aggiornamento del 2 gennaio 2027 — Cemu-nx 1.3.8

Cemu-nx è l'emulatore che permette di eseguire giochi Wii U su Switch e Switch 2 tramite software non ufficiale. La versione 1.3.8, uscita alle 03:51 italiane, migliora la gestione dei controller Wii Remote e consente di usare i controlli integrati e il primo controller senza fili come due giocatori distinti. Si può associare il pulsante HOME e, su Switch 2, visualizzare risoluzione e fotogrammi al secondo.

### Approfondimento tecnico

I Wii Remote partono senza MotionPlus fino alla richiesta del gioco, come sulla Wii U: l'autore ritiene che ciò possa risolvere il multiplayer di Mario Party 10, ma non lo conferma con un test. L'opzione CPU Boost è stata rimossa su Switch 2; viene indicato Ounce-clk, uno strumento per regolare le frequenze, come alternativa. Entrambi i file NRO sono elencati. Il firmware minimo e le prestazioni su console non sono stati verificati indipendentemente. Necessari ambiente homebrew e copie personali dei giochi.

[Release 1.3.8](https://github.com/NaGaa95/Cemu-nx/releases/tag/1.3.8)

## Aggiornamento del 2 gennaio 2027 — Dolphin-nx 1.2.7

Dolphin-nx, emulatore di GameCube e Wii, aggiunge su Switch 2 una modalità GameShare sperimentale: fino a tre altre console possono partecipare e ciascuna mostra sul proprio schermo il Game Boy Advance (GBA) associato alla partita. È pensata per i giochi che sfruttano il collegamento tra GameCube e GBA; non significa che tutti i giochi diventino compatibili con GameShare.

Sono disponibili anche indicatori di risoluzione e FPS, cioè i fotogrammi al secondo, nuove opzioni di associazione dei pulsanti e una correzione per il login al servizio di obiettivi RetroAchievements.

### Approfondimento tecnico

La release allinea il fork al progetto Dolphin originale, rimuove CPU Boost su Switch 2 (l'autore indica il plugin Ounce-clk come alternativa), segnala lo spazio disponibile nella memoria Wii prima di installare un WAD e permette di aggiungere una mod Riivolution come voce separata nella libreria. La modalità GameShare è esplicitamente sperimentale. La release è stata pubblicata alle 05:09 italiane; l'API GitHub elenca due NRO separati per Switch 2 e Switch 1. Firmware numerico, compatibilità per gioco e prestazioni non verificati indipendentemente.

[Release Dolphin-nx 1.2.7](https://github.com/NaGaa95/dolphin-nx/releases/tag/1.2.7)
