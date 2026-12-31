---
slug: "switch2-remote"
title: "switch2-remote: Streaming HDMI da browser o Moonlight"
description: "Streaming HDMI da browser o Moonlight"
date: "2026-12-18"
category: pc-accessori
featured: false
projects: ["switch2-remote"]
sources: ["https://github.com/seungwook0417/switch2-remote","https://github.com/seungwook0417/switch2-remote/commit/826089314efee3cd7ea38694390466ba00eab339","https://github.com/seungwook0417/switch2-remote/commit/5e1f1929f7875495aa06038c692b3cf4e752f14f"]
cover: "images/covers/news/switch2-remote.svg"
coverAlt: "switch2-remote — Streaming HDMI da browser o Moonlight"
---

Host Linux acquisisce HDMI e simula un controller Bluetooth; nessuna installazione sulla console. Supporto a più giocatori con adattatori separati.

## Requisiti e limiti

Dock, acquisizione HDMI e Bluetooth; latenza non verificata.

[Fonte originale](https://github.com/seungwook0417/switch2-remote).

## Aggiornamento del 31 dicembre 2026 — Moonlight: corretto il cambio turno e modificato l'encoder

Nel codice del 30 dicembre il bridge Moonlight ignora la vibrazione di collegamento di un controller per i primi cinque secondi: prima poteva interpretarla come il segnale di cambio turno e spostare il gamepad inattivo su un altro giocatore. Il 31 dicembre cambia anche la distribuzione dell'encoder video: per ragioni di licenza l'immagine Docker viene costruita sull'host Linux, che ora richiede git. Arriva una nuova icona. Entrambe le modifiche sono indicate nel changelog come non ancora rilasciate; non risultano nuove misure indipendenti di latenza o prove su console.

[Fonte 1](https://github.com/seungwook0417/switch2-remote/commit/826089314efee3cd7ea38694390466ba00eab339) · [Fonte 2](https://github.com/seungwook0417/switch2-remote/commit/5e1f1929f7875495aa06038c692b3cf4e752f14f)
