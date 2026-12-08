---
slug: "kaitube-100-youtube-video-hardware"
title: "KaiTube 1.0: YouTube su Switch 2 con login QR e video hardware fino a 4K"
description: "Il client homebrew di Sank-kab rinnova accesso all'account, player, decodifica hardware e navigazione."
date: "2026-12-06"
category: homebrew
featured: true
projects: ["kaitube"]
sources: ["https://github.com/Sank-kab/KaiTube/releases/tag/v1.0.0","https://github.com/Sank-kab/KaiTube","https://github.com/Sank-kab/KaiTube/releases/tag/v1.0.1","https://github.com/Sank-kab/KaiTube/commit/4371d0bbeba884a6e4993279ec71cb3f44b730ea","https://github.com/Sank-kab/KaiTube/blob/4371d0bbeba884a6e4993279ec71cb3f44b730ea/BINARY-AUDIT.md","https://github.com/Sank-kab/KaiTube/releases/tag/v1.1.0"]
cover: "images/covers/news/kaitube-100-youtube-video-hardware.svg"
coverAlt: "KaiTube 1.0 — YouTube e video hardware"
---

KaiTube raggiunge la versione **1.0.0** il 6 dicembre, con un importante aggiornamento del client YouTube non ufficiale per Switch 2. Il progetto di Sank-kab gira come homebrew nativo nell'ambiente kaiHEN e non richiede un browser desktop.

## Login più comodo e contenuti personali

La novità più visibile è il login tramite codice e QR nell'applicazione. L'accesso usa il flusso di autenticazione YouTube TV e permette, secondo le note di release, di consultare iscrizioni, cronologia, video salvati e playlist. Il vecchio sistema di importazione dei cookie resta disponibile, ma non è più l'unica modalità.

## Un player riprogettato

La decodifica hardware viene selezionata automaticamente per H.264, VP9 e AV1, con ripiego software quando necessario. La qualità automatica punta a 1080p in modalità portatile e 2160p in dock; queste sono impostazioni obiettivo, non prestazioni garantite per ogni video.

Il player offre inoltre velocità da 0,5x a 2x, sottotitoli, selezione della qualità e SponsorBlock. Le note descrivono miglioramenti alla ricerca all'interno dei video, alla partenza della riproduzione e alla gestione dell'audio. Sono state aggiornate anche le librerie FFmpeg e OunceVK.

## Disponibilità e limiti

È disponibile un NRO pubblico. La build usa libkaihen 20261201.1 e un toolchain aggiornato; è necessario un ambiente kaiHEN compatibile già funzionante. La release non dimostra nuovi firmware supportati, e non abbiamo benchmark indipendenti del 4K.

KaiTube è indipendente da Google e Nintendo: il funzionamento dipende anche dalle modifiche del servizio YouTube. Trattandosi di un client sperimentale con accesso ad account personali, conviene usare prudenza e non condividere file di sessione o credenziali.

## Aggiornamento del 7 dicembre — KaiTube 1.0.1

La nuova release pubblica include il NRO e un file di checksum. Il menu della qualità mostra ora soltanto le risoluzioni realmente disponibili per il video selezionato. Cambiare la qualità nelle impostazioni si riflette già sul video successivo.

Il lavoro più importante riguarda 1440p e 4K: l'autore ha modificato la gestione dei buffer del decoder hardware per evitare blocchi, con ripiego software e passaggio a uno stream alternativo se la riproduzione si ferma. Durante il buffering anche l'audio viene sospeso per mantenere la sincronizzazione. Sono gestiti meglio anche i video verticali e ultrawide. Non sono benchmark indipendenti né una garanzia di 4K fluido.

La build mantiene il collegamento statico delle librerie per ridurre gli errori di incompatibilità ABI con kaiHEN. È richiesto l'avvio di hbmenu in modalità memoria completa (title override); non è dichiarato un nuovo firmware compatibile. Attenzione: token e cookie di sessione sono conservati senza cifratura sulla microSD. Non condividere questi file o i relativi backup.

## Aggiornamento dell'8 dicembre — KaiTube 1.1.0

La release del 7 dicembre aggiunge aggiornamento integrato del NRO con verifica SHA-256 e rollback, temi, azioni sull'account, filtri di ricerca e cache su SD. Il player integra capitoli, tracce audio alternative, anteprime durante lo scorrimento, modalità audio con schermo oscurato e chat live in sola lettura. Rimangono i requisiti kaiHEN e title override e le cautele sui token di sessione. Le prestazioni dichiarate non sono misure indipendenti.
