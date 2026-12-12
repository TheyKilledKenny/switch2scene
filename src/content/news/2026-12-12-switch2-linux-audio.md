---
slug: "switch2-linux-audio"
title: "switch2-linux-audio: Audio Bluetooth su Linux"
description: "Audio Bluetooth su Linux. Il progetto permette a un PC Linux di ricevere l'audio Bluetooth di Switch 2, gestire il volume e, con hardware compatibile, risvegliare la console dalla sospensione."
date: "2026-12-12"
category: pc-accessori
featured: false
projects: ["switch2-linux-audio"]
sources: ["https://github.com/JakeMartinezz/switch2-linux-audio"]
cover: "images/covers/news/switch2-linux-audio.svg"
coverAlt: "switch2-linux-audio — Audio Bluetooth su Linux"
---

Il progetto permette a un PC Linux di ricevere l'audio Bluetooth di Switch 2, gestire il volume e, con hardware compatibile, risvegliare la console dalla sospensione. La documentazione descrive quattro comportamenti Bluetooth osservati tramite reverse engineering.

## Requisiti

BlueZ, PipeWire, WirePlumber; adattatore compatibile per il risveglio.

## Limiti e disponibilità

Codec SBC, latenza dichiarata 160–300 ms, test su una sola console e firmware; non risveglia una console spenta. Le informazioni provengono dalla documentazione dell'autore; non abbiamo effettuato test indipendenti.

## Fonti

- [Repository e documentazione originale](https://github.com/JakeMartinezz/switch2-linux-audio)
