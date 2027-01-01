---
slug: "kaidockperf-skyerday"
title: "kaiDockPerf 0.4.0: il progetto originale si aggiorna a kaiHEN 1.0.0"
description: "Il plugin di skyerday mantiene le prestazioni del profilo dock in portatile quando la console è alimentata. La nuova release è distinta dai fork."
date: "2026-12-30"
category: modding
projects: ["kaidockperf-skyerday"]
sources: ["https://github.com/skyerday/kaiDockPerf","https://github.com/skyerday/kaiDockPerf/releases/tag/v0.4.0","https://github.com/skyerday/kaiDockPerf/commit/6b8b10bf9a066b708bf99bdc21d6ece446e99122","https://github.com/skyerday/kaiDockPerf/commit/3f8d4bc6e62ab77a349a5a7a949738cd2e69f11b","https://github.com/skyerday/kaiDockPerf/releases/tag/v0.6.0"]
cover: "images/covers/news/kaidockperf-skyerday.svg"
coverAlt: "kaiDockPerf 0.4.0 — Profilo dock in portatile"
---

Il progetto originale di skyerday ha pubblicato kaiDockPerf 0.4.0 il 30 dicembre alle 12:54 CET. È disponibile un archivio ZIP. Non va confuso con i fork di bokalmaga o ZaarourZ, che seguono numerazioni e strategie diverse.

## Prestazioni dock senza il dock

Il plugin mantiene il profilo di prestazioni dock quando la console è alimentata e comunica al gioco che si trova in questa modalità. Scollegando l'alimentazione ripristina il profilo portatile. La versione 0.4.0 adatta il modulo al nuovo kaiHEN 1.0.0 e alla disposizione aggiornata dei plugin; la release richiede kaiHEN 1.0.0 o successivo. Non è un nuovo exploit.

## Test e limiti

L'autore dichiara test su una sola console, con Stellar Blade attraverso KaiVesper; non sono documentate lunghe sessioni né una verifica indipendente. Il firmware numerico non è indicato. L'aumento delle frequenze in portatile aumenta calore e consumi: il limite termico predefinito dichiarato è 75 °C, ma le protezioni software non eliminano il rischio di instabilità o danni. Il progetto sostituisce un modulo di kaiHEN; errori di configurazione possono impedire l'avvio dell'ambiente. Rischi anche per salvataggi e account.

[Release 0.4.0](https://github.com/skyerday/kaiDockPerf/releases/tag/v0.4.0) · [Repository e documentazione](https://github.com/skyerday/kaiDockPerf)

## Aggiornamento del 31 dicembre 2026 — In arrivo un overlay per cambiare modalità durante il gioco

Il commit del 31 dicembre introduce nei sorgenti della versione 0.6.0 un overlay basato su libultrahand 2.7.0 per visualizzare e commutare la modalità dock o portatile attribuita al gioco. Il codice aggiorna anche la gestione delle sessioni tra overlay e backend. Non è stato possibile confermare una release scaricabile della 0.6.0; i risultati prestazionali e la compatibilità con specifici firmware restano da verificare. Le cautele termiche della versione precedente rimangono valide.

[Fonte originale 1](https://github.com/skyerday/kaiDockPerf/commit/3f8d4bc6e62ab77a349a5a7a949738cd2e69f11b)

## Aggiornamento del 1 gennaio 2027 — Confermata la release 0.6.0

La release ufficiale 0.6.0 è stata pubblicata il 31 dicembre alle 15:32 italiane e contiene kaiDockPerf-0.6.0.zip. Richiede kaiHEN 1.0.0 o successivo; l'overlay è facoltativo e richiede Ultrahand 2.7.1 o successivo. Le note prevedono procedure di migrazione differenti da 0.5.0 e dalle versioni precedenti. Consultare la documentazione originale prima di aggiornare. Non sono disponibili prove indipendenti né misure di prestazioni della nuova build; restano i rischi termici e di instabilità.

[Release ufficiale](https://github.com/skyerday/kaiDockPerf/releases/tag/v0.6.0)
