---
slug: "switch2-linux-controller"
title: "Switch2-Linux collega Joy-Con 2 e Pro Controller 2 al PC via Bluetooth"
description: "Il programma gestisce i controller su Linux e permette di usare i Joy-Con 2 insieme, singolarmente o come mouse."
date: "2026-12-21"
category: pc-accessori
projects: ["switch2-linux-controller"]
sources: ["https://github.com/PiersIdk/Switch2-Linux","https://github.com/PiersIdk/Switch2-Linux/commit/159dff319c9d6981f8eeb28178547ed930a63ef2","https://github.com/PiersIdk/Switch2-Linux/releases/tag/v0.1.4","https://github.com/PiersIdk/Switch2-Linux/releases/tag/v0.1.5","https://github.com/PiersIdk/Switch2-Linux/commit/7d84ff77832cea47915eec1e48ebbf05d268bdb2"]
cover: "images/covers/news/switch2-linux-controller.svg"
coverAlt: "Switch2-Linux — Controller senza fili"
---

Il programma gestisce i controller su Linux e permette di usare i Joy-Con 2 insieme, singolarmente o come mouse.

Il nome può trarre in inganno. Switch2-Linux si esegue **sul computer** e gestisce i controller senza aggiungere moduli al kernel. I giochi li ricevono come normali periferiche di input.

Per il Pro Controller 2 gli sviluppatori riferiscono di aver provato sensori di movimento e vibrazione in Ryujinx ed Eden. Il progetto elenca anche il controller GameCube di Nintendo Switch Online, con supporto ai grilletti analogici.

## Requisiti e limiti

Computer Linux con Bluetooth e controller compatibile. Le prove riportate per il Pro Controller 2 non coprono tutte le combinazioni di periferiche e giochi.

[Fonte originale](https://github.com/PiersIdk/Switch2-Linux) · [Fonte 2](https://github.com/PiersIdk/Switch2-Linux/commit/159dff319c9d6981f8eeb28178547ed930a63ef2)

## Aggiornamento del 1° gennaio 2027 — Versioni 0.1.4 e 0.1.5

Le due release pubblicate questa notte migliorano l'applicazione per Linux: la 0.1.4 introduce il tema chiaro, scuro o automatico, mentre la 0.1.5 riunisce tema e controllo delle nuove versioni nella pagina App. L'aggiornamento mantiene gli abbinamenti e le preferenze secondo l'autore.

È disponibile un AppImage x86-64 per entrambe le versioni. Il progetto richiede una distribuzione Linux a 64 bit con systemd, BlueZ e Bluetooth LE. L'autore riferisce test su Fedora KDE per abbinamento, riconnessione, pulsanti e Pro Controller 2; movimento e vibrazione dei Joy-Con nei giochi e registrazione dal microfono della cuffia non sono ancora completamente verificati. Non si tratta di Linux installato sulla console.

[Release 0.1.4](https://github.com/PiersIdk/Switch2-Linux/releases/tag/v0.1.4) · [Release 0.1.5](https://github.com/PiersIdk/Switch2-Linux/releases/tag/v0.1.5)
