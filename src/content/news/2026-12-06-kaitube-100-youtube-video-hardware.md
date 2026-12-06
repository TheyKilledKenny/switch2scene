---
slug: "kaitube-100-youtube-video-hardware"
title: "KaiTube 1.0: YouTube su Switch 2 con login QR e video hardware fino a 4K"
description: "Il client homebrew di Sank-kab rinnova accesso all'account, player, decodifica hardware e navigazione."
date: "2026-12-06"
category: homebrew
featured: true
projects: ["kaitube"]
sources: ["https://github.com/Sank-kab/KaiTube/releases/tag/v1.0.0","https://github.com/Sank-kab/KaiTube"]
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
