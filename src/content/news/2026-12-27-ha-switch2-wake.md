---
slug: "ha-switch2-wake"
title: "Home Assistant può risvegliare Switch 2 via Bluetooth senza ESP32"
description: "Il progetto di Muulfz permette di includere il risveglio di Switch 2 in un’automazione domestica. La versione 0.1.0 usa il Bluetooth del sistema Linux su cui gira il servizio."
date: "2026-12-27"
category: pc-accessori
projects: ["ha-switch2-wake"]
sources: ["https://github.com/Muulfz/ha-switch2-wake","https://github.com/Muulfz/ha-switch2-wake/releases/tag/v0.1.0"]
cover: "images/covers/news/ha-switch2-wake.svg"
coverAlt: "ha-switch2-wake — Risveglio da Home Assistant"
---

Il progetto di Muulfz permette di includere il risveglio di Switch 2 in un’automazione domestica. La versione 0.1.0 usa il Bluetooth del sistema Linux su cui gira il servizio.

## Risveglio da Home Assistant

Il servizio riceve la richiesta tramite MQTT e trasmette un breve segnale Bluetooth Low Energy. Ignora i messaggi conservati dal server, così una vecchia richiesta non viene ripetuta quando il servizio riparte.

## Requisiti e limiti

Occorrono un adattatore Bluetooth compatibile e una console in modalità riposo. Il progetto ha pubblicato la prima versione il 27 dicembre.

La conferma indica che il segnale è partito. La console non invia una risposta che certifichi il risveglio e la funzione non accende una Switch 2 completamente spenta.

[Documentazione](https://github.com/Muulfz/ha-switch2-wake) · [Versione 0.1.0](https://github.com/Muulfz/ha-switch2-wake/releases/tag/v0.1.0)
