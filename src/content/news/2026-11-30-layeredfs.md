---
slug: "layeredfs-kaihen"
title: "LayeredFS: una nuova era per il modding"
description: "kaiHEN integra LayeredFS, mentre i game loader sperimentano un nuovo approccio per i giochi Switch 1 e Switch 2."
date: "2026-11-30"
category: modding
featured: true
projects: ["kaihen","nx2-layered","nx2-flow","n-launcher","nx2-brerun"]
sources: ["https://github.com/ouncebrew/kaihen/releases/tag/20261128.1","https://github.com/Olmectron/nx2-layered","https://github.com/Olmectron/nx2-flow/releases/tag/v0.3.2","https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.24","https://github.com/byizmysh/nx2-brerun/releases/tag/v0.8.14","https://github.com/ouncebrew/kaihen/issues/51","https://github.com/ouncebrew/kaihen/issues/72","https://github.com/ouncebrew/kaihen/pull/66"]
---

Il 28 novembre kaiHEN ha integrato LayeredFS, un sistema familiare a chi conosce Atmosphère. I giochi possono leggere risorse modificate sulla microSD, comprese texture, traduzioni e patch del codice, senza modificare direttamente i file originali installati.

## 🎮 Un nuovo modo di avviare i giochi

Olmectron ha pubblicato nx2-layered: anziché adattare ogni gioco a un runtime homebrew, utilizza un titolo ospitante compatibile. nx2-flow ha adottato LayeredFS come modalità predefinita, mantenendo il loader NUP precedente. N Launcher e NX2 BreRun stanno estendendo il supporto ai titoli Switch 1.

## ⚠️ Compatibilità e salvataggi

Il gioco può dipendere dalle risorse e dai permessi del titolo ospitante. I launcher sperimentali possono scambiare i salvataggi del donor: una copia indipendente è indispensabile. Non si tratta di un nuovo exploit o di un CFW permanente, e la compatibilità universale non è dimostrata.

## Aggiornamento del 14 dicembre 2026 — Limiti e proposte LayeredFS

La issue 51 documenta un crash con una traduzione di Tears of the Kingdom Switch 2 Edition 1.3.0 su kaiHEN 20261201.1: la sostituzione interessa un RomFS diverso da quello dei dati specifici Switch 2. La issue 72 propone accesso alla SD per log e configurazioni delle mod. La PR 66 propone di consentire modifiche CodeFS ad alcuni programmi di sistema e applet; l'autore dichiara test su creport e Album, ma non aggiunge supporto RomFS né ai programmi dati. Tutte e tre sono aperte: non sono correzioni distribuite.

- [Fonte originale](https://github.com/ouncebrew/kaihen/issues/51)
- [Fonte originale](https://github.com/ouncebrew/kaihen/issues/72)
- [Fonte originale](https://github.com/ouncebrew/kaihen/pull/66)
