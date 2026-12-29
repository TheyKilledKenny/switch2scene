---
slug: "mkw-recomp"
title: "Mario Kart World su PC: mkw-recomp 0.1.25"
description: "FSR 4 e correzioni grafiche NVIDIA."
date: "2026-12-14"
category: porting
featured: false
projects: []
sources: ["https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.25","https://github.com/adriadam10/mkw-recomp/commit/d0d9ae2d6b79438ffb90cae7ba983941dd890622","https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.26","https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.27","https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.28"]
cover: "images/covers/news/mkw-recomp.svg"
coverAlt: "Mario Kart World su PC: mkw-recomp 0.1.25 — FSR 4 e correzioni grafiche NVIDIA."
---

La ricompilazione statica di Mario Kart World per Windows e Linux traduce il codice ARM64 in C e usa Vulkan per la grafica. La versione 0.1.25 introduce FSR 4 opzionale, corregge il terreno delle piste sulle GPU NVIDIA e aggiunge un comando per simulare il movimento del controller. FSR 4 richiede hardware e librerie compatibili; su Windows è previsto il ripiego su FSR 3.1. Il progetto è sperimentale, richiede una copia propria del gioco e non garantisce prestazioni o compatibilità universali. Nessun test indipendente effettuato.

## Fonti

- [Release e note originali](https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.25)

## Aggiornamento del 17 dicembre 2026

Il codice della 0.1.26 aggiorna la gestione del mapping dei controller SDL; non è confermata una nuova distribuzione binaria.

## Aggiornamento del 17 dicembre 2026

La 0.1.26 aggiunge touchscreen e mouse opzionale, importazione salvataggi, ottimizzazioni split screen e AMD Anti-Lag 2 opzionale. Correzioni HDR NVIDIA e rendering Intel; nessun guadagno di latenza RADV dichiarato.

## Aggiornamento del 24 dicembre 2026 — Meno scatti nella prova della Coppa Guscio

La 0.1.27 consente di scegliere il monitor e lo schermo intero esclusivo. Introduce anche la generazione adattiva dei fotogrammi.

Nella terza gara della Coppa Guscio, su Ryzen 9 5900X, lo sviluppatore ha misurato un calo del tempo del fotogramma più lento da 178–193 a 141–151 millisecondi in otto prove su nove. La media degli FPS è rimasta invariata. Il vantaggio riguarda quindi gli scatti più evidenti.

[Fonte 1](https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.27)

## Aggiornamento del 29 dicembre 2026 — Mario Kart World 0.1.28: terreno corretto e meno perdite di memoria

La versione pubblicata il 27 dicembre corregge il terreno troppo scuro su schede con 4–6 GB di memoria video, GPU integrate AMD e Steam Deck. Le note riportano anche il ripristino di elementi della vegetazione e dei vortici, correzioni a due perdite di memoria, qualità delle texture adattiva, FXAA e una modalità stereoscopica 3D opzionale. L'interfaccia ultrawide è stata estesa a menu e cerimonie.

Il progetto indica test circoscritti: la generazione dei fotogrammi in split screen è stata osservata con due giocatori e FSR 4 su AMD, mentre altre configurazioni restano da verificare. Non abbiamo effettuato test indipendenti. Il runtime PC richiede i dati della propria copia del gioco.

[Note della release](https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.28)
