---
slug: "ouncedvr-video-encoder-ffmpeg"
title: "Streaming dalla Switch 2: OunceDVR, encoder H.264 e FFmpeg"
description: "Una release di streaming e due sviluppi delle librerie multimediali aprono nuove possibilità."
date: "2026-12-04"
category: homebrew
featured: true
projects: ["ouncedvr","libounce","ffmpeg-ounce"]
sources: ["https://github.com/calbeeb/OunceDVR/releases/tag/v0.5.1","https://github.com/ouncebrew/libounce/pull/21","https://github.com/ouncebrew/FFmpeg/commit/d598c6d553b32cf0d7825951c35ce3fb285eebc4"]
---

## 📺 OunceDVR 0.5.1

Il 2 dicembre calbeeb ha pubblicato OunceDVR 0.5.1, con modulo NSO, configuratore NRO e client di streaming. L'obiettivo è acquisire video dei giochi a 1080p60 in H.264, con audio stereo e bitrate configurabile da 2 a 24 Mbps attraverso TCP. Sono prestazioni dichiarate, non benchmark indipendenti. La documentazione indica firmware 23.0.1 e kaiHEN 20261201.1, con mod specifica per titolo. Il menu HOME non è supportato.

## 🎬 Encoder e decoder

Il 3 dicembre kurumuz ha proposto in libounce la PR #21 per il client videnc, con test dichiarati a 1280×720 in tre formati e decodifica riuscita tramite FFmpeg. La PR è aperta: non è ancora una funzionalità ufficialmente distribuita, né un'applicazione di streaming autonoma.

Separatamente, il ramo Ounce di FFmpeg contiene adattamenti alla compilazione e al decoder hardware T239 per H.264, VP8, VP9 e AV1. Questi sviluppi potrebbero facilitare applicazioni multimediali future, ma non dimostrano latenza, compatibilità o prestazioni universali.
