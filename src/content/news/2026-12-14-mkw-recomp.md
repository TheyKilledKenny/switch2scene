---
slug: "mkw-recomp"
title: "Mario Kart World su PC: mkw-recomp 0.1.25"
description: "FSR 4 e correzioni grafiche NVIDIA."
date: "2026-12-14"
category: porting
featured: false
projects: []
sources: ["https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.25","https://github.com/adriadam10/mkw-recomp/commit/d0d9ae2d6b79438ffb90cae7ba983941dd890622","https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.26","https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.27","https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.28","https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.29","https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.30","https://github.com/adriadam10/mkw-recomp/commit/4a954617862859970a68261ddf22583b6b00db5c"]
cover: "images/covers/news/mkw-recomp.svg"
coverAlt: "Mario Kart World su PC: mkw-recomp 0.1.25 — FSR 4 e correzioni grafiche NVIDIA."
---

mkw-recomp è un progetto che permette di eseguire Mario Kart World su PC Windows e Linux partendo dalla propria copia del gioco. Non è un emulatore: converte il codice della console in un programma compilato per il computer, usando Vulkan per la grafica. La versione 0.1.25 introduce FSR 4 opzionale, corregge il terreno delle piste sulle GPU NVIDIA e aggiunge un comando per simulare il movimento del controller. FSR 4 richiede hardware e librerie compatibili; su Windows è previsto il ripiego su FSR 3.1. Il progetto è sperimentale, richiede una copia propria del gioco e non garantisce prestazioni o compatibilità universali. Nessun test indipendente effettuato.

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

## Aggiornamento del 2 gennaio 2027 — Due release e nuove opzioni per lo schermo diviso

Le versioni 0.1.29 (29 dicembre, 21:25 italiane) e 0.1.30 (1° gennaio, 17:27 italiane) introducono l'esecuzione sperimentale oltre 60 fotogrammi al secondo con il gioco 1.9.0, nuove opzioni per personalizzare le gare, correzioni alla velocità di oggetti ed effetti e miglioramenti per lo schermo diviso. La 0.1.30 mira anche a ridurre gli scatti più lunghi su PC con poca memoria video o pochi processori. Non si tratta di un aumento garantito degli FPS.

### Approfondimento tecnico

Nella 0.1.29 sono dichiarati miglioramenti alla gestione dei thread, all'indicazione dei pulsanti per ciascun controller e al DLSS per tre o quattro giocatori. La 0.1.30 corregge effetti e fisica con frequenze sopra i 60 FPS e aggiunge gare opzionali con 8, 12 o 16 partecipanti. Filmati, prove a tempo e LAN rimangono a 60 FPS secondo le note della 0.1.29.

Un commit del 2 gennaio alle 05:01 italiane aggiunge l'opzione di posizionare gli indicatori di gara ai bordi dell'area di ogni giocatore su monitor ultrawide. È disattivata di default e l'autore riferisce prove con gioco 1.8.0, RTX 4050 Laptop e più giocatori a 21:9 e 32:9. Il commit è presente nel repository principale, ma non è ancora una release successiva alla 0.1.30. I pacchetti Windows e Linux delle due release sono elencati; nessuna prova indipendente eseguita.

[Release 0.1.29](https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.29) · [Release 0.1.30](https://github.com/adriadam10/mkw-recomp/releases/tag/v0.1.30) · [Commit schermo diviso](https://github.com/adriadam10/mkw-recomp/commit/4a954617862859970a68261ddf22583b6b00db5c)
