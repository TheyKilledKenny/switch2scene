---
slug: "project-spider"
title: "Project Spider prova i quattro universi di Shattered Dimensions su Switch 2"
description: "Il port sperimentale parte dal gioco Xbox 360. L’autore riporta menu e livelli avviabili in tutte e quattro le ambientazioni, con prestazioni diverse."
date: "2026-12-21"
category: porting
projects: ["project-spider"]
sources: ["https://github.com/345688646789-ui/project-spider-nx2","https://github.com/345688646789-ui/project-spider-nx2/commit/df9ea0c8be19e28340bd6764fc7f279cdc9a83a9","https://github.com/345688646789-ui/project-spider-nx2/commit/755591505ead56628af9cd25e5ca5d1c85b7b49a","https://github.com/345688646789-ui/project-spider-nx2/commit/49fe6b2d4b782bf7d883f31d88c499c978c2f36b","https://github.com/345688646789-ui/project-spider-nx2/blob/49fe6b2d4b782bf7d883f31d88c499c978c2f36b/marvel-spider-man-ps4/README.md"]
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

## Aggiornamento del 29 dicembre 2026 — La V47 di Shattered Dimensions e lo stato del port PS4

Il commit del 29 dicembre porta i sorgenti di Shattered Dimensions alla 1.3.0 (BUILD_V47). Arrivano antialiasing MSAA 2× con ripiego a 4× se necessario, cache per le letture dei file, una correzione per le risorse dei thread e misure GPU più dettagliate. L'audit alla base delle modifiche è stato eseguito su Linux x86-64. Il README riferisce anche 30 FPS a batteria con V47 e preset che comprende la generazione dei fotogrammi: non è una misura dei soli FPS nativi né un benchmark indipendente.

Il progetto ospita inoltre un port distinto, **Marvel's Spider-Man per PS4**, ancora in alpha. Il README dettagliato indica 7–10 FPS nella Manhattan aperta con V35 e, per la V36 provata il 23 dicembre, circa 8,4 minuti per caricare il salvataggio e un nuovo crash GPU. Le prestazioni delle build precedenti non vanno attribuite alla V36. Il riferimento dei test è firmware 23.0.1 con kaiHEN; non ci sono binari pronti e servono copie personali dei rispettivi giochi.

[Fonte originale](https://github.com/345688646789-ui/project-spider-nx2/commit/49fe6b2d4b782bf7d883f31d88c499c978c2f36b) · [Stato del port PS4](https://github.com/345688646789-ui/project-spider-nx2/blob/49fe6b2d4b782bf7d883f31d88c499c978c2f36b/marvel-spider-man-ps4/README.md).
