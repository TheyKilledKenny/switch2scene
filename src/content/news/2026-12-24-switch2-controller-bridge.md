---
slug: "switch2-controller-bridge"
title: "ESP32-C3 e Switch2-Pico, dalla porta USB alla console e viceversa"
description: "Due progetti sperimentali affrontano problemi opposti. Il primo permette a un dispositivo USB di inviare comandi a Switch 2. Il secondo permette di usare i controller della console su un computer."
date: "2026-12-24"
category: pc-accessori
projects: ["switch2-controller-bridge"]
sources: ["https://github.com/y52en/esp32c3-switch2-controller", "https://github.com/dimizago/switch2-pico"]
cover: "images/covers/news/switch2-controller-bridge.svg"
coverAlt: "Controller DIY — Due progetti in direzioni opposte"
---

Due progetti sperimentali affrontano problemi opposti. Il primo permette a un dispositivo USB di inviare comandi a Switch 2. Il secondo permette di usare i controller della console su un computer.

## Due progetti in direzioni opposte

Il firmware di y52en riceve lo stato dei pulsanti via USB e lo trasmette alla console tramite Bluetooth LE. Switch2-Pico di dimizago riceve invece il segnale di un controller Nintendo e presenta un dispositivo USB al computer. Fra i controller previsti ci sono Pro Controller per Switch 2 e Joy-Con 2.

## Che cosa serve

Il primo progetto usa una scheda ESP32-C3. Il secondo è destinato a Raspberry Pi Pico 2 W o schede compatibili con nRF52840.

Entrambi sono sperimentali. In particolare, lo sviluppatore di Switch2-Pico precisa di non aver ancora provato il firmware su hardware reale.

[Documentazione del progetto](https://github.com/y52en/esp32c3-switch2-controller)

[Seconda fonte](https://github.com/dimizago/switch2-pico)
