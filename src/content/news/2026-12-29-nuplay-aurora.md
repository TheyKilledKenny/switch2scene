---
slug: "nuplay-aurora"
title: "NUPlay Aurora 0.5.6: una libreria retro con copertine e cartelle personalizzate"
description: "Il launcher per Switch 2 organizza più sistemi retro, aggiunge il download delle copertine e migliora il gestore dei file."
date: "2026-12-29"
category: homebrew
projects: ["nuplay-aurora"]
sources: ["https://github.com/amariscalc/NUPlay","https://github.com/amariscalc/NUPlay/releases/tag/v0.5.6","https://github.com/amariscalc/NUPlay/commit/5cdf99a1efc2c51e5d332f5124df6bc08316dd87","https://github.com/amariscalc/NUPlay/commit/e3470d4c0353b7dfef1213c0239c74ee40adf09f","https://github.com/amariscalc/NUPlay/releases/tag/v0.6.0","https://github.com/amariscalc/NUPlay/releases/tag/v0.6.5","https://github.com/amariscalc/NUPlay/commit/31250cd14d389e10cfcc6940af6631212c5ef45f"]
cover: "images/covers/news/nuplay-aurora.svg"
coverAlt: "NUPlay Aurora — Libreria retro e copertine"
---

NUPlay Aurora è un menu non ufficiale pensato per organizzare e avviare le proprie librerie di giochi sulla Switch 2, inclusi programmi che riproducono vecchie console (emulatori). Serve una console già abilitata all'esecuzione di app homebrew, ad esempio tramite kaiHEN. La versione 0.5.6 del 29 dicembre, pubblicata alle 18:54 italiane, punta soprattutto alla gestione della microSD, senza cambiare gli emulatori inclusi rispetto alla 0.5.5.

## Una libreria più flessibile

Si possono scegliere cartelle personalizzate per Switch, Switch 2 e ogni emulatore, anche alla radice della microSD. Il file manager consente di creare cartelle e gestire le copie, con conferma prima di cancellare o sovrascrivere. La ricerca di copertine usa una raccolta online di miniature libretro e richiede una connessione Internet.

Il launcher combina core integrati per diversi sistemi retro e programmi separati per altri, fra cui Toronja per Nintendo 3DS, PPSSPP per PSP e RetroArch/Flycast per Dreamcast. La compatibilità dipende dal singolo emulatore e dal gioco; il mouse dei Joy-Con 2 resta sperimentale.

## Pacchetti disponibili

La release offre un archivio SD completo e uno con i soli componenti software. Chi usa già la 0.5.5 può sostituire il solo NRO di Aurora secondo gli autori. Non sono inclusi giochi, BIOS, firmware o chiavi. Il firmware minimo preciso non è dichiarato nelle note consultate.

[Repository](https://github.com/amariscalc/NUPlay) · [Release](https://github.com/amariscalc/NUPlay/releases/tag/v0.5.6)

## Aggiornamento del 31 dicembre 2026 — Aurora 0.6.0 è disponibile: nuovo loader, copertine e icona HOME

La versione 0.6.0, pubblicata il 31 dicembre alle 20:19 italiane, introduce un nuovo loader per i giochi Switch 2 (quello precedente resta selezionabile), il supporto ai pacchetti di miglioramento Switch 2 Edition e una modalità diretta sperimentale per giochi Switch 1 a 64 bit. Gli autori segnalano correzioni di compatibilità per Super Mario Bros. Wonder, Cyberpunk 2077, Zelda: Breath of the Wild – Switch 2 Edition e Mario Kart 8 Deluxe aggiornato. Non è una garanzia di compatibilità universale.

Arrivano anche le lingue inglese, spagnola e giapponese, le copertine Switch 2 da nlib e le immagini personali dalla microSD, un'icona per aprire Aurora dalla HOME quando kaiHEN è attivo, avvisi sulla memoria, diagnostica più dettagliata e una funzione di backup della NAND riprendibile. È previsto il dump delle proprie cartucce; la release non include giochi, BIOS, firmware o chiavi. Gli autori raccomandano kaiHEN 1.0.0, ma non indicano un nuovo firmware minimo né dimostrano un nuovo metodo di accesso alla console. L'installazione di titoli non firmati può compromettere la console o l'account; l'icona HOME è una funzione facoltativa.

Sono elencati due ZIP pubblici (pacchetto SD e soli componenti) e un file SHA256SUMS. Non abbiamo effettuato test indipendenti né scaricato i pacchetti.

[Fonte originale 1](https://github.com/amariscalc/NUPlay/commit/e3470d4c0353b7dfef1213c0239c74ee40adf09f) · [Fonte originale 2](https://github.com/amariscalc/NUPlay/releases/tag/v0.6.0)

## Aggiornamento del 2 gennaio 2027 — Aurora 0.6.5 aggiunge multimedia e streaming

La release, pubblicata il 1° gennaio alle 22:14 italiane, aggiunge due raccolte di programmi installabili direttamente dalla console: lettori di video e radio, e applicazioni per lo streaming di giochi. Si può scegliere quale applicazione scaricare o aggiornare anziché sostituire l'intero pacchetto. I client sono progetti indipendenti, non servizi integrati o abbonamenti inclusi in Aurora. Per il gioco a distanza servono, secondo il servizio, una console PlayStation propria, un PC compatibile o un account e un piano cloud adeguati.

### Approfondimento tecnico

Le cinque app multimediali sono OunceTube, KaiTube, KaiVideo, KaiPlayer e KaiRadio. Green-NX accede a Xbox Cloud Gaming, Switch2NOW a GeForce NOW, Akira a PlayStation Remote Play e Super Moonlight NX2 a un PC con Sunshine. Aurora scarica dalle release originali, controlla SHA-256 quando disponibile e prepara sostituzioni recuperabili. Sono elencati ZIP SD, ZIP di aggiornamento e checksum. La documentazione riporta prove di download e installazione in cartelle di test, non una verifica completa della riproduzione su console; Green-NX resta sperimentale. Nessun firmware numerico nuovo dimostrato. Il servizio FTP va usato soltanto su rete fidata.

[Release 0.6.5](https://github.com/amariscalc/NUPlay/releases/tag/v0.6.5) · [Sorgenti](https://github.com/amariscalc/NUPlay/commit/31250cd14d389e10cfcc6940af6631212c5ef45f)
