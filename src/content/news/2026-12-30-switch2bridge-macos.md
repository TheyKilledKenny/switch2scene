---
slug: "switch2bridge-macos"
title: "Switch2Bridge: USB sperimentale e diagnostica per il Pro Controller 2 su Mac"
description: "La preview 1.5.0 distingue connessione, input e permessi; la stabile resta 1.4.0 e il collaudo hardware è pendente."
date: "2026-12-30"
category: pc-accessori
projects: ["switch2bridge-macos"]
sources: ["https://github.com/mlstr0m/switch2bridge-macos","https://github.com/mlstr0m/switch2bridge-macos/releases/tag/v1.4.0","https://github.com/mlstr0m/switch2bridge-macos/releases/tag/v1.5.0-beta.1"]
cover: "images/covers/news/switch2bridge-macos.svg"
coverAlt: "Switch2Bridge — Preview 1.5.0 su Mac"
---

La documentazione di [Switch2Bridge](https://github.com/mlstr0m/switch2bridge-macos) consultata il 30 dicembre presenta la versione in sviluppo 1.5.0. Il tool macOS per Pro Controller 2 aggiunge diagnostica separata di connessione, ricezione input e permessi di uscita, e propone il collegamento USB cablato come alternativa sperimentale al Bluetooth LE.

La versione stabile indicata dall'autore rimane [1.4.0](https://github.com/mlstr0m/switch2bridge-macos/releases/tag/v1.4.0). La preview non è un download stabile e il test con controller fisico è ancora pendente. Il programma produce pressioni di tasti e pacchetti DSU, non necessariamente un gamepad nativo macOS; movimento e vibrazione non sono supportati. La build è firmata ad hoc ma non notarizzata: il progetto raccomanda di mantenere attivo Gatekeeper. Non richiede una modifica della console.

## Precisazione del 30 dicembre 2026 — La beta USB del 22 dicembre

La pre-release 1.5.0-beta.1 era già disponibile dal 22 dicembre alle 22:54 UTC: non è una release del 30 dicembre. GitHub elenca un DMG. La connessione USB è sperimentale e disattivata di default; la stabile raccomandata resta 1.4.0. L'autore dichiara 224 controlli automatici con hardware simulato, ma non il collaudo USB/Bluetooth con un controller fisico. Nessuna prova indipendente; niente giroscopio, vibrazione o gamepad HID virtuale nativo.

[Fonte originale](https://github.com/mlstr0m/switch2bridge-macos/releases/tag/v1.5.0-beta.1)
