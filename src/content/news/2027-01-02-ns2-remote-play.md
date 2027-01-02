---
slug: "ns2-remote-play"
title: "NS2 Remote Play: streaming esterno della Switch 2 con Mac ed ESP32"
description: "Un progetto combina acquisizione HDMI, Sunshine, Moonlight e un controller ESP32-S3 per giocare da altri dispositivi senza modificare la console."
date: "2027-01-02"
category: pc-accessori
featured: false
projects: ["ns2-remote-play"]
sources: ["https://github.com/BoDove/ns2-remote-play"]
cover: "images/covers/news/ns2-remote-play.svg"
coverAlt: "NS2 Remote Play — Streaming video e controller remoto"
---

**NS2 Remote Play** è un progetto esterno per giocare a distanza con Switch 2: il video della console viene acquisito da una scheda HDMI e inviato a un telefono, tablet o computer, mentre una piccola scheda ESP32-S3 simula il controller. Non risulta necessaria una modifica software alla console.

I sorgenti sono stati segnalati il 2 gennaio. L'autore indica come configurazione un Mac Apple Silicon, una scheda di acquisizione 4K60, una scheda ESP32-S3 con due porte USB e un isolatore USB indicato come obbligatorio per proteggere l'hardware. Sunshine svolge il ruolo di server video e Moonlight quello di client; è previsto anche un client Android personalizzato. Non è disponibile una release verificata.

## Approfondimento tecnico

La documentazione descrive acquisizione UVC con AVFoundation, codifica hardware VideoToolbox in HEVC/H.264, audio stereo e una comunicazione separata verso l'ESP32-S3 che emula un Pro Controller USB. Sono dichiarati supporto al giroscopio, risveglio Bluetooth da riposo e collegamenti remoti tramite Tailscale. Le specifiche di 4K60 e la frequenza dei comandi indicata dall'autore non equivalgono a misure indipendenti della latenza o della qualità effettiva. Non sono verificati pacchetti pronti, compatibilità completa dei client o risultati indipendenti.

[Repository e sorgenti](https://github.com/BoDove/ns2-remote-play)
