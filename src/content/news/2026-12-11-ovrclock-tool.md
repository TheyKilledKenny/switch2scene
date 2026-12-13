---
slug: "ovrclock-tool"
title: "ovrclock-tool: profili CPU, GPU e memoria per kaiHEN"
description: "Un plugin sperimentale e un'app companion per gestire le frequenze per gioco."
date: "2026-12-11"
category: homebrew
featured: false
projects: ["ovrclock-tool"]
sources: ["https://github.com/pawchive/ovrclock-tool","https://github.com/pawchive/ovrclock-tool/commit/25d0cb65fe30d46d85dcfa281593617fb1b2c30b"]
cover: "images/covers/news/ovrclock-tool.svg"
coverAlt: "ovrclock-tool — Profili di frequenza per gioco"
---

ovrclock-tool propone una gestione delle frequenze di CPU, GPU e memoria per singolo gioco sotto kaiHEN. Il repository di pawchive descrive due componenti: un plugin NSO che mantiene i profili tramite clkrst e un'app NRO per visualizzare le frequenze e modificarli.

## Stato del progetto

Il README documenta la compilazione con ounce-devkit e cita il ricaricamento dei plugin con kaiHEN 1.0. Questo riferimento non dimostra che kaiHEN 1.0 sia già stato pubblicato. Non sono verificati binari, firmware numerico o risultati hardware.

## Attenzione alle frequenze

Non sono disponibili benchmark indipendenti. Modificare le frequenze può aumentare consumi, temperature e instabilità: non è una promessa di prestazioni superiori. Il progetto va considerato sperimentale.

[Repository e sorgenti](https://github.com/pawchive/ovrclock-tool).

## Aggiornamento del 13 dicembre 2026

Il commit remove temp limiter elimina il limite termico configurabile del plugin e il ritorno automatico alle frequenze di sistema quando viene superato. Il protocollo IPC passa a 4; la lettura delle temperature rimane. Non implica la rimozione delle protezioni hardware della console. È una modifica sperimentale, non una release verificata: evitare di affidarsi al plugin come protezione termica.

[Dettagli](https://github.com/pawchive/ovrclock-tool/commit/25d0cb65fe30d46d85dcfa281593617fb1b2c30b).
