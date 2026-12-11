---
slug: "switch2-wake-from-pi"
title: "Switch 2 Wake from Pi: accendere la console dallo standby con Pico W"
description: "Un firmware MicroPython per Raspberry Pi Pico W permette il risveglio remoto della console via rete locale."
date: "2026-12-11"
category: pc-accessori
featured: false
projects: ["switch2-wake-from-pi"]
sources: ["https://github.com/Recognition101/switch2-wake-from-pi","https://github.com/Recognition101/switch2-wake-from-pi/commit/76a546748f17f4a136d1a2241e8dc630bca7868e"]
cover: "images/covers/news/switch2-wake-from-pi.svg"
coverAlt: "Switch 2 Wake from Pi — Risveglio con Pico W"
---

Un Raspberry Pi Pico W può diventare un piccolo accessorio per risvegliare la propria Switch 2 dallo standby. Il progetto di Recognition101 usa un firmware MicroPython personalizzato e un modulo Bluetooth per conservare e riprodurre il segnale del Joy-Con 2 associato. Un'interfaccia HTTP consente il controllo dalla rete locale.

## Requisiti e limiti

Il README descrive la compilazione del firmware e la configurazione Wi-Fi. Il progetto è distinto dalle soluzioni ESP32 già disponibili. Il commit del 10 dicembre aggiorna la dipendenza ty, non introduce una nuova funzione di risveglio. Non abbiamo verificato un binario pronto né effettuato test hardware. Non è un jailbreak e non dimostra l'accensione da spegnimento completo. Usare esclusivamente sulla propria console e mantenere il servizio sulla rete fidata, senza esporlo a Internet.

[Repository e sorgenti](https://github.com/Recognition101/switch2-wake-from-pi).
