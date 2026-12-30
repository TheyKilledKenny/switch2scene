---
slug: "nx2apple-stream"
title: "NX2Apple-Stream: un fork per giocare in streaming da Mac a iPhone e Apple TV"
description: "Il progetto integra la gestione dell'host Sunshine e usa NXStream come client in rete locale. La prima verifica su dispositivi reali è ancora attesa."
date: "2026-12-29"
category: pc-accessori
projects: ["nx2apple-stream"]
sources: ["https://github.com/Kleindonzz/NX2Apple-Stream","https://github.com/Kleindonzz/NX2Apple-Stream/releases/tag/v2026.12.29-2350","https://github.com/LNPANDY/NX2Apple","https://github.com/Kleindonzz/NXStream","https://github.com/LizardByte/Sunshine"]
cover: "images/covers/news/nx2apple-stream.svg"
coverAlt: "NX2Apple-Stream — Da Mac a iPhone e Apple TV"
---

Un nuovo fork di NX2Apple aggiunge la gestione dello streaming in rete locale. Non esegue il gioco sul telefono attraverso una nuova ricompilazione: il gioco gira sul Mac e audio e video vengono inviati a iPhone o Apple TV tramite il client NXStream.

## Sunshine integrato nel launcher

Il pannello di impostazioni permette di individuare Sunshine, avviare o fermare l'host e gestire l'abbinamento. Sunshine resta un programma separato; per il ritorno dei comandi verso macOS è richiesto un driver virtuale. In alternativa il controller può restare collegato al Mac. Il README indica 1080p60, HEVC e 40 Mbps come configurazione iniziale, non come prestazioni misurate.

## Release disponibile, prove ancora attese

Il pacchetto macOS ARM64 del 29 dicembre alle 16:51 italiane è disponibile con firma ad hoc. Le note indicano che le prove di streaming su dispositivi reali non sono ancora state svolte. Il progetto riguarda la rete locale e non dimostra nuova compatibilità dei giochi Switch 2. Il fork va distinto da NX2Apple upstream.

[Repository](https://github.com/Kleindonzz/NX2Apple-Stream) · [Release](https://github.com/Kleindonzz/NX2Apple-Stream/releases/tag/v2026.12.29-2350)
