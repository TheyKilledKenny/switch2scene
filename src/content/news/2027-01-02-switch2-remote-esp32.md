---
slug: "switch2-remote-esp32"
title: "Switch 2 Remote ESP32: macro e comandi dal browser, ancora da collaudare"
description: "Firmware ESP32-S3 per emulare un controller wireless e integrare comandi e macro in Home Assistant; non ancora provato sulla console."
date: "2027-01-02"
category: pc-accessori
featured: false
projects: ["switch2-remote-esp32"]
sources: ["https://github.com/cosmicflow2512/switch2-remote-esp32"]
cover: "images/covers/news/switch2-remote-esp32.svg"
coverAlt: "Switch 2 Remote ESP32 — Controller virtuale e domotica"
---

**Switch 2 Remote ESP32** è un firmware sperimentale per una scheda ESP32-S3 che si presenta alla console come un controller senza fili. Il progetto propone comandi da browser, sequenze di pulsanti registrabili (macro) e integrazione con Home Assistant, senza modificare il software della console.

La documentazione avverte però che associazione Bluetooth, risveglio e pressione dei pulsanti non sono stati confermati su una Switch 2 reale con questo firmware. Non è una soluzione pronta e verificata. La console deve essere in riposo per poter essere risvegliata; non può essere accesa da completamente spenta.

## Approfondimento tecnico

Sono previsti API HTTP, rilevamento MQTT per Home Assistant e controlli opzionali dei servizi di kaiHEN, ambiente homebrew della console. Questi ultimi verificano la risposta di un servizio di rete, non sono un exploit e non attivano autonomamente kaiHEN. La scheda non vede lo schermo: le macro dipendono dalla posizione dei menu.

L'autore dichiara test in emulazione per pagina web, macro, backup e MQTT. Il driver Bluetooth di base è stato provato dal suo autore in condizioni differenti, senza Wi-Fi concorrente. Anche la rete isolata opzionale è ancora da collaudare fisicamente: non va considerata una garanzia contro aggiornamenti o ban. Nessuna release verificata. L'accesso web senza password espone il controllo a chi si trova nella rete locale.

[Repository e sorgenti](https://github.com/cosmicflow2512/switch2-remote-esp32)
