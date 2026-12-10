---
slug: "switch2-wake-up"
title: "Switch 2 Wake Up: risveglio BLE con ESPHome"
description: "Un proof of concept usa ESP32 o Flipper Zero per risvegliare la console."
date: "2026-12-10"
category: pc-accessori
featured: false
projects: ["switch2-wake-up"]
sources: ["https://github.com/BMouser/switch2-wake-up"]
cover: "images/covers/news/switch2-wake-up.svg"
coverAlt: "Switch 2 Wake Up — Sorgenti"
---

BMouser ha pubblicato un esperimento per risvegliare la Switch 2 tramite Bluetooth Low Energy. Il repository documenta due implementazioni: un'app Flipper Zero e un componente ESPHome per ESP32.

L'autore spiega che il segnale di risveglio dipende da un controller già associato alla console. La variante Flipper è un proof of concept, mentre ESPHome è quella utilizzata nel suo impianto personale. Alcuni parametri sono ancora hardcoded.

Non si tratta di un exploit né di un metodo di associazione universale. Nessuna release o compatibilità firmware numerica verificata. È distinto da Switch2Wake di Fruitsmart, già documentato.
