---
slug: "switch2-xbox-controllers"
title: "Un controller Xbox su Switch 2 con una scheda ESP32-S3"
description: "Il progetto di o-jcardenass usa una piccola scheda per far riconoscere un controller Xbox alla Switch 2 come un Pro Controller wireless. La console e il pad comunicano entrambi con la scheda via Bluetooth."
date: "2026-12-24"
category: pc-accessori
projects: ["switch2-xbox-controllers"]
sources: ["https://github.com/o-jcardenass/switch2-xbox-controllers"]
cover: "images/covers/news/switch2-xbox-controllers.svg"
coverAlt: "Controller Xbox — Un ponte Bluetooth fra pad e console"
---

Il progetto di o-jcardenass usa una piccola scheda per far riconoscere un controller Xbox alla Switch 2 come un Pro Controller wireless. La console e il pad comunicano entrambi con la scheda via Bluetooth.

## Un ponte Bluetooth fra pad e console

L’autore riferisce che funzionano pulsanti, stick, riattivazione della console, indicazione della batteria e vibrazione dei motori principali. Sono stati provati i modelli Xbox 1914 e 1708, ma la versione finale del firmware non è stata ricontrollata separatamente su entrambi.

## Che cosa serve

Servono un controller Xbox con Bluetooth LE e una scheda ESP32-S3 per ciascun pad. La prova descritta usa una sola scheda e una sola console.

Mancano i controlli di movimento e la vibrazione dei grilletti. Il funzionamento di più schede sulla stessa console resta da verificare.

[Documentazione del progetto](https://github.com/o-jcardenass/switch2-xbox-controllers)
