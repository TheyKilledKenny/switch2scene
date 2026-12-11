---
slug: "switch2-controller-api"
title: "Switch 2 Controller API: comandi via rete da Linux"
description: "API REST per inviare pulsanti, stick e macro a Switch 2 tramite Bluetooth da Linux."
date: "2026-12-11"
category: pc-accessori
featured: false
projects: ["switch2-controller-api"]
sources: ["https://github.com/msageha/switch2-controller-api","https://github.com/hannahbee91/nuxbt"]
cover: "images/covers/news/switch2-controller-api.svg"
coverAlt: "Switch 2 Controller API — Controller virtuale via HTTP"
---

Un progetto di msageha espone un controller virtuale per Switch 2 tramite API HTTP. La parte Bluetooth Classic è affidata a nuxbt, che emula un Pro Controller; l’API gestisce connessione, pulsanti, stick e sequenze di input. Il README indica Debian 13 e un adattatore BR/EDR. Non è un nuovo exploit.

## Limiti

Il servizio non ha autenticazione: chiunque sulla LAN può inviare comandi. Va isolato su una rete fidata. La configurazione BlueZ richiede un host dedicato e non è compatibile con container LXC isolati. La risposta HTTP di accettazione indica soltanto che il comando è in coda, non che sia arrivato alla console. Non risultano test indipendenti o una release binaria verificata.

[Repository e sorgenti](https://github.com/msageha/switch2-controller-api).
