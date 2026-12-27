---
slug: "ouncedvr-video-encoder-ffmpeg"
title: "Streaming dalla Switch 2: OunceDVR, encoder H.264 e FFmpeg"
description: "Una release di streaming e due sviluppi delle librerie multimediali aprono nuove possibilità."
date: "2026-12-04"
category: homebrew
featured: true
projects: ["ouncedvr","libounce","ffmpeg-ounce"]
sources: ["https://github.com/calbeeb/OunceDVR/releases/tag/v0.5.1","https://github.com/ouncebrew/libounce/pull/21","https://github.com/ouncebrew/FFmpeg/commit/d598c6d553b32cf0d7825951c35ce3fb285eebc4","https://github.com/calbeeb/OunceDVR/releases/tag/v1.0","https://github.com/giorgiobrullo/OunceDVR/commit/3dc19a222867a69cb89480dce9dd04c90478160e","https://github.com/giorgiobrullo/OunceDVR/commit/767bbcff86d072cf7fd769b6b9ec80f06707bd37"]
cover: "images/covers/news/ouncedvr-video-encoder-ffmpeg.svg"
coverAlt: "OunceDVR 1.0 — Streaming USB e giochi Switch 1"
---

## 📺 OunceDVR 0.5.1

Il 2 dicembre calbeeb ha pubblicato OunceDVR 0.5.1, con modulo NSO, configuratore NRO e client di streaming. L'obiettivo è acquisire video dei giochi a 1080p60 in H.264, con audio stereo e bitrate configurabile da 2 a 24 Mbps attraverso TCP. Sono prestazioni dichiarate, non benchmark indipendenti. La documentazione indica firmware 23.0.1 e kaiHEN 20261201.1, con mod specifica per titolo. Il menu HOME non è supportato.

## 🎬 Encoder e decoder

Il 3 dicembre kurumuz ha proposto in libounce la PR #21 per il client videnc, con test dichiarati a 1280×720 in tre formati e decodifica riuscita tramite FFmpeg. La PR è aperta: non è ancora una funzionalità ufficialmente distribuita, né un'applicazione di streaming autonoma.

Separatamente, il ramo Ounce di FFmpeg contiene adattamenti alla compilazione e al decoder hardware T239 per H.264, VP8, VP9 e AV1. Questi sviluppi potrebbero facilitare applicazioni multimediali future, ma non dimostrano latenza, compatibilità o prestazioni universali.

## Aggiornamento — 8 dicembre 2026

OunceDVR 1.0, pubblicato l'8 dicembre, sostituisce le patch per singolo titolo con un sistema globale per i giochi Switch 2 e aggiunge il supporto ai giochi Switch 1 e agli homebrew. Tornano il collegamento USB e la possibilità di fermare o riavviare il plugin senza riavviare la console. Client e configuratore sono stati rinnovati; sono disponibili pacchetti Windows x64, Linux x64/ARM64 e macOS ARM64.

La release richiede kaiHEN 20261201.1 e include fork modificati di kaiHEN e ounce-hbloader: prima di aggiornare occorre conservare una copia dei file e rimuovere i componenti obsoleti secondo le indicazioni dell'autore. La compatibilità globale è dichiarata dal progetto, non verificata titolo per titolo in modo indipendente. Nessun nuovo firmware supportato dimostrato.

## Aggiornamento del 27 dicembre 2026 — Su Mac un fork prova la decodifica hardware

Nella variante di giorgiobrullo, il programma che riceve il video su macOS può usare VideoToolbox per decodificare il flusso H.264. Se il decoder hardware non è disponibile resta la decodifica software.

Una seconda modifica misura il ritardo sul computer. Questo valore riguarda solo una parte del percorso del video. I due interventi del 27 dicembre appartengono al fork e non indicano una nuova versione del progetto originale.

[Fonte 1](https://github.com/giorgiobrullo/OunceDVR/commit/3dc19a222867a69cb89480dce9dd04c90478160e) · [Fonte 2](https://github.com/giorgiobrullo/OunceDVR/commit/767bbcff86d072cf7fd769b6b9ec80f06707bd37)
