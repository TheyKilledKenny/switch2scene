---
slug: "sm64ds-dx-switch2"
title: "Super Mario 64 DS DX arriva su Switch 2 con un renderer ottimizzato"
description: "La versione 0.2.0 del port ARM64 riduce il lavoro grafico nelle sequenze filmate; i benchmark sono su PC, non sulla console."
date: "2027-01-01"
category: porting
projects: ["sm64ds-dx-switch2"]
sources: ["https://github.com/zaarourz321/sm64ds-dx-switch2","https://github.com/zaarourz321/sm64ds-dx-switch2/releases/tag/v0.2.0"]
cover: "images/covers/news/sm64ds-dx-switch2.svg"
coverAlt: "SM64DS DX per Switch 2 — Port ARM64 sperimentale"
---

Super Mario 64 DS DX, progetto di justWoody e dei contributori basato sulla decompilazione guidata da Tango, riceve un adattamento indipendente per Switch 2 firmato zaarourz321. La release 0.2.0 è stata pubblicata il 1° gennaio alle 20:42 italiane.

## Rendering più leggero, ma i numeri arrivano dal PC

Il renderer riusa i livelli grafici invariati e riduce gli aggiornamenti delle texture. Nelle sequenze compatibili evita di disegnare lo schermo non visibile, mantenendo tempi del gioco e dell'audio. Su tre replay desktop a 720p l'autore misura una riduzione del tempo medio di elaborazione da 19,58 a 9,90 ms; non sono FPS della Switch 2.

## Disponibilità e requisiti

La release elenca NRO, ZIP di installazione, sorgenti e SHA256SUMS. Serve un ambiente homebrew funzionante e una copia personale della cartuccia europea ASMP, non inclusa. La build rimane sperimentale: firmware preciso, compatibilità e prestazioni su hardware reale non sono confermati. Conservare una copia dei salvataggi prima di aggiornare.

[Repository e sorgenti](https://github.com/zaarourz321/sm64ds-dx-switch2) · [Release originale](https://github.com/zaarourz321/sm64ds-dx-switch2/releases/tag/v0.2.0).
