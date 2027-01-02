---
slug: "switch2-capture-studio"
title: "Switch 2 Capture Studio: registrazione e streaming da PC"
description: "Un progetto Rust per acquisire il video HDMI, gestire la diretta e la chat su Windows, macOS e Linux. Build CI riuscite, nessuna release verificata."
date: "2027-01-02"
category: pc-accessori
projects: ["switch2-capture-studio"]
sources: ["https://github.com/barefacedstorm/switch2-capture-studio","https://github.com/barefacedstorm/switch2-capture-studio/blob/7a10d9d39ac7530f98b06d0cdbbba26182f60ded/README.md","https://github.com/barefacedstorm/switch2-capture-studio/blob/7a10d9d39ac7530f98b06d0cdbbba26182f60ded/src/capture.rs","https://github.com/barefacedstorm/switch2-capture-studio/blob/7a10d9d39ac7530f98b06d0cdbbba26182f60ded/src/rtmp.rs","https://github.com/barefacedstorm/switch2-capture-studio/commit/7a10d9d39ac7530f98b06d0cdbbba26182f60ded","https://github.com/barefacedstorm/switch2-capture-studio/actions/runs/53223144309"]
cover: "images/covers/news/switch2-capture-studio.svg"
coverAlt: "Switch 2 Capture Studio — Dirette e acquisizione HDMI"
---

**Switch 2 Capture Studio** è un programma per computer pensato per chi registra le proprie partite o trasmette in diretta. Usa una scheda di acquisizione HDMI per ricevere il video della console: non è un'app homebrew da installare su Switch 2 e non richiede un jailbreak per acquisire il normale segnale video.

Il progetto vuole riunire in una sola applicazione la visualizzazione del gioco, i controlli della diretta e la chat degli spettatori su Twitch e YouTube. Il README descrive anche registrazione locale, gestione del microfono e sovrapposizioni grafiche per la trasmissione. Si può mantenere la finestra del gioco separata da quella dei controlli. I sorgenti sono pubblici dal 1° gennaio; nella notte del 2 gennaio il codice ha ricevuto modifiche alla disposizione delle finestre e delle sovrapposizioni.

La compilazione automatica e i test unitari del commit delle 01:29 italiane risultano riusciti su Windows, macOS e Linux. Non risultano release GitHub distribuite. Questi controlli non dimostrano che tutte le funzioni operino con una Switch 2 reale, né che siano raggiunti 120 Hz o particolari valori di latenza.

## Approfondimento tecnico

Il programma è scritto in Rust. Il codice di acquisizione prevede V4L2 su Linux, API native tramite nokhwa su Windows e macOS e un percorso alternativo tramite FFmpeg. Se non trova una scheda compatibile può generare un segnale dimostrativo: una finestra animata non è prova di cattura dalla console.

La documentazione descrive rendering con wgpu e trasmissione RTMP/RTMPS. Il modulo di streaming cerca encoder H.264 disponibili tramite FFmpeg, con alternative software e un percorso GStreamer su Linux. Le accelerazioni hardware, la compatibilità delle schede di acquisizione, l'effettiva fluidità e i risultati delle dirette dipendono dall'ambiente e non sono stati collaudati dalla redazione. Il firmware della console non è specificato. Non scaricare presunti installer da fonti non ufficiali.

[Repository e sorgenti](https://github.com/barefacedstorm/switch2-capture-studio) · [Test automatici](https://github.com/barefacedstorm/switch2-capture-studio/actions/runs/53223144309) · [Codice di acquisizione](https://github.com/barefacedstorm/switch2-capture-studio/blob/7a10d9d39ac7530f98b06d0cdbbba26182f60ded/src/capture.rs)
