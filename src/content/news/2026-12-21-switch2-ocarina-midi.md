---
slug: "switch2-ocarina-midi"
title: "Una tastiera MIDI per suonare l’ocarina di Zelda su Switch 2"
description: "Un piccolo adattatore traduce le note di uno strumento MIDI in comandi per Ocarina of Time. Accetta strumenti Bluetooth o collegati via cavo."
date: "2026-12-21"
category: pc-accessori
projects: ["switch2-ocarina-midi"]
sources: ["https://github.com/josephpauljohnston/switch2-ocarina-midi","https://github.com/josephpauljohnston/switch2-ocarina-midi/commit/0320f9ce984e83910f308416b80eebf28fd192a6"]
cover: "images/covers/news/switch2-ocarina-midi.svg"
coverAlt: "Ocarina MIDI — Zelda e la tastiera MIDI"
---

Premi un tasto sulla tastiera e Link suona la nota corrispondente. È l’idea alla base di **Switch 2 Ocarina MIDI Controller**, un progetto di josephpauljohnston che usa una scheda con chip nRF52840 come ponte fra strumento e console.

Lo strumento invia le note via Bluetooth MIDI o attraverso un ingresso MIDI cablato. Dal lato della console la scheda si presenta come un controller USB. Il musicista può modificare la configurazione dal browser usando Web Bluetooth.

## Requisiti e limiti

Scheda Pro Micro nRF52840, strumento MIDI e collegamento USB alla console. La documentazione non indica kaiHEN come requisito. Il progetto richiede hardware dedicato. Mancano misure indipendenti della latenza e una conferma della compatibilità con tutti gli strumenti.

[Fonte originale](https://github.com/josephpauljohnston/switch2-ocarina-midi) · [Documentazione](https://github.com/josephpauljohnston/switch2-ocarina-midi/commit/0320f9ce984e83910f308416b80eebf28fd192a6)
