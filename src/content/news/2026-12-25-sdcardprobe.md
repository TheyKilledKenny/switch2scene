---
slug: "sdcardprobe"
title: "SDCardProbe misura la latenza della microSD su Switch 2"
description: "Due microSD con la stessa velocità dichiarata possono impiegare tempi diversi per leggere tanti piccoli file. SDCardProbe 1.2.0 misura anche questa differenza direttamente sulla console."
date: "2026-12-25"
category: homebrew
projects: ["sdcardprobe"]
sources: ["https://github.com/kazumogux/sd-card-probe-ns2"]
cover: "images/covers/news/sdcardprobe.svg"
coverAlt: "SDCardProbe — Quanto risponde la microSD?"
---

Due microSD con la stessa velocità dichiarata possono impiegare tempi diversi per leggere tanti piccoli file. SDCardProbe 1.2.0 misura anche questa differenza direttamente sulla console.

## Quanto risponde la microSD?

Oltre alla capacità e alle velocità sequenziali, il programma misura il tempo richiesto da 2.000 letture casuali da 4 KiB. Nelle prove del 24 dicembre, le schede sotto i 300 microsecondi di media hanno dato risultati migliori all’avvio di kaiHEN tramite Civilization VII rispetto a quelle sopra i 600.

## Che cosa serve

Il programma richiede una Switch 2 con kaiHEN già funzionante. Il firmware di riferimento è 23.0.1. Per misurare la scrittura crea un file temporaneo da 256 MiB sulla scheda.

Il confronto comprende appena 5–10 tentativi per scheda. I tempi osservati non bastano a prevedere il successo di un avvio né a certificare la sicurezza di una microSD.

[Documentazione del progetto](https://github.com/kazumogux/sd-card-probe-ns2)
