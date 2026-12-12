---
slug: "nx2-local-updater-esp32"
title: "NX2 Local Updater: Aggiornamento offline da Windows"
description: "Aggiornamento offline da Windows. Il frontend Windows di NX2 Local Updater usa una scheda ESP32-S3 come interfaccia radio LDN, evitando Linux e la necessità di una Switch 1 durante il trasferimento."
date: "2026-12-12"
category: modding
featured: false
projects: ["nx2-local-updater-esp32"]
sources: ["https://github.com/kazumogux/nx2-windows-esp32"]
cover: "images/covers/news/nx2-local-updater-esp32.svg"
coverAlt: "NX2 Local Updater — Aggiornamento offline da Windows"
---

Il frontend Windows di NX2 Local Updater usa una scheda ESP32-S3 come interfaccia radio LDN, evitando Linux e la necessità di una Switch 1 durante il trasferimento. L'autore indica circa 30 minuti di trasferimento. Restano necessari i propri dump e il materiale PC_SERVER del progetto originale.

## Requisiti

Windows, ESP32-S3 N16R8 con USB nativa, dump propri.

## Limiti e disponibilità

Non attiva exFAT, non è un downgrade né un nuovo exploit. Rischio brick e incompatibilità tra varianti firmware. Le informazioni provengono dalla documentazione dell'autore; non abbiamo effettuato test indipendenti.

## Fonti

- [Repository e documentazione originale](https://github.com/kazumogux/nx2-windows-esp32)
