---
slug: "esp32-switch2pro-dongle"
title: "ESP32-S3: un ricevitore per usare il Pro Controller 2 su altri dispositivi"
description: "Una piccola scheda può fare da ponte wireless verso PC, Switch 1 e altri host. Firmware presente nel repository; compatibilità non collaudata indipendentemente."
date: "2027-01-02"
category: pc-accessori
featured: false
projects: ["esp32-switch2pro-dongle"]
sources: ["https://github.com/wikiliu/esp32-switch2pro-dongle/commit/1500f10f4443409ba63932c0109f105712dc4ee7","https://github.com/wikiliu/esp32-switch2pro-dongle/blob/1500f10f4443409ba63932c0109f105712dc4ee7/README.md"]
cover: "images/covers/news/esp32-switch2pro-dongle.svg"
coverAlt: "ESP32-S3 Switch 2 Pro Dongle — Ricevitore wireless per Pro 2"
---

Questo progetto di wikiliu trasforma una piccola scheda ESP32-S3 in un ricevitore wireless per il Pro Controller di Switch 2. L'idea è utilizzare lo stesso controller su PC, sulla prima Switch e su altri dispositivi USB, senza dover modificare Switch 2. Il primo commit pubblico individuato è del 2 gennaio alle 16:47 italiane.

L'autore descrive due schede compatibili, la ESP32-S3 N16R8 e la SuperMini, e quattro modalità di riconoscimento del controller. Il ricevitore si presenta al dispositivo collegato come un pad USB compatibile. Le impostazioni di pulsanti, vibrazione e sensibilità possono essere conservate sulla scheda.

## Approfondimento tecnico

La comunicazione wireless usa Bluetooth Low Energy e l'uscita USB offre quattro profili: Switch 1 Pro, Xbox 360 XInput, DualSense e HID generico. Il progetto deriva da precedenti lavori comunitari per ricevitori Pro Controller 2. La documentazione dichiara supporto a Windows, Switch 1, SteamOS, Linux, Android e macOS, ma non all'autenticazione richiesta dalle console PS5 e Xbox, al jack audio o ad Amiibo NFC. Il risveglio wireless della prima Switch non è supportato.

Nel repository sono presenti un file binario del firmware e il relativo elenco checksum; non risulta una release taggata. Non abbiamo scaricato il firmware, verificato il checksum o provato la compatibilità fisica. Le capacità descritte sono quelle dichiarate dall'autore.

[Repository e sorgenti](https://github.com/wikiliu/esp32-switch2pro-dongle/commit/1500f10f4443409ba63932c0109f105712dc4ee7) · [Documentazione originale](https://github.com/wikiliu/esp32-switch2pro-dongle/blob/1500f10f4443409ba63932c0109f105712dc4ee7/README.md)
