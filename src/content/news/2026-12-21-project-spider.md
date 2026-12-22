---
slug: "project-spider"
title: "Project Spider prova i quattro universi di Shattered Dimensions su Switch 2"
description: "Il port sperimentale parte dal gioco Xbox 360. L’autore riporta menu e livelli avviabili in tutte e quattro le ambientazioni, con prestazioni diverse."
date: "2026-12-21"
category: porting
projects: ["project-spider"]
sources: ["https://github.com/345688646789-ui/project-spider-nx2","https://github.com/345688646789-ui/project-spider-nx2/commit/df9ea0c8be19e28340bd6764fc7f279cdc9a83a9","https://github.com/345688646789-ui/project-spider-nx2/commit/755591505ead56628af9cd25e5ca5d1c85b7b49a"]
cover: "images/covers/news/project-spider.svg"
coverAlt: "Project Spider — Shattered Dimensions"
---

Il port sperimentale parte dal gioco Xbox 360. L’autore riporta menu e livelli avviabili in tutte e quattro le ambientazioni, con prestazioni diverse.

Nei test dell’autore il capitolo Noir supera i 30 FPS in portatile, mentre il livello di Kraven scende a una mediana di 28,7 FPS. Il divario aiuta a capire perché una sola scena non basta a descrivere le prestazioni del port.

La versione 1.0 dei sorgenti, identificata come **BUILD_V42**, aggiunge un contatore degli FPS che si può nascondere. Le prove precedenti fanno riferimento alla base grafica a 960 × 540.

## Requisiti e limiti

Copia personale Xbox 360. L’autore ha provato Switch 2 con kaiHEN su firmware 23.0.1. Le modifiche della V42 attendono conferma su hardware. Le misure precedenti provengono da una sola console. Il repository non contiene il gioco né un’applicazione pronta.

[Fonte originale](https://github.com/345688646789-ui/project-spider-nx2) · [Fonte 2](https://github.com/345688646789-ui/project-spider-nx2/commit/df9ea0c8be19e28340bd6764fc7f279cdc9a83a9)

## Aggiornamento del 22 dicembre 2026 — FSR e fotogrammi intermedi per Spider-Man

La versione **1.2.0** dei sorgenti aggiunge AMD FSR 1.0 e un menu per le impostazioni grafiche. Nella prova in portatile su firmware 23.0.1, l’autore riporta circa 30 FPS di base a 960 × 540. Con la generazione opzionale di fotogrammi LSFG 3.1, che richiede una propria copia di Lossless Scaling, l’uscita video raggiunge circa 55–60 FPS.

Il gioco continua a elaborare la scena a circa 30 FPS. Le immagini intermedie rendono più fluido il movimento senza raddoppiare la frequenza con cui il gioco risponde ai comandi.

[Fonte originale](https://github.com/345688646789-ui/project-spider-nx2/commit/755591505ead56628af9cd25e5ca5d1c85b7b49a) · [Fonte complementare](https://github.com/345688646789-ui/project-spider-nx2)
