---
slug: "nx2netoffline"
title: "nx2netoffline sperimenta un collegamento USB fra Switch 2 ed ESP32-S3"
description: "La prima prova di nx2netoffline mostra un piccolo canale di comunicazione bidirezionale fra una scheda ESP32-S3 e un’applicazione homebrew. La velocità dichiarata è di circa venti caratteri al secondo."
date: "2026-12-28"
category: homebrew
projects: ["nx2netoffline"]
sources: ["https://github.com/mio-aotearoa/nx2netoffline","https://github.com/mio-aotearoa/nx2netoffline/commit/a3c980b87398405083ac39d2f2adcf345500ac15"]
cover: "images/covers/news/nx2netoffline.svg"
coverAlt: "nx2netoffline — Un prototipo per brevi messaggi"
---

La prima prova di nx2netoffline mostra un piccolo canale di comunicazione bidirezionale fra una scheda ESP32-S3 e un’applicazione homebrew. La velocità dichiarata è di circa venti caratteri al secondo.

## Un prototipo per brevi messaggi

Il dato aiuta a capire la portata della dimostrazione del 28 dicembre. Il collegamento può trasmettere brevi messaggi di controllo, ma non trasporta il traffico Internet della console.

## Requisiti e limiti

Il prototipo richiede la scheda esterna e software dedicato. Il progetto è disponibile in forma di sorgenti e non indica un firmware minimo verificato.

La prova non dimostra che la console sia isolata dai servizi online. Non sono disponibili verifiche indipendenti sull’efficacia del progetto come filtro di rete.

[Documentazione](https://github.com/mio-aotearoa/nx2netoffline) · [Aggiornamento del progetto](https://github.com/mio-aotearoa/nx2netoffline/commit/a3c980b87398405083ac39d2f2adcf345500ac15)
