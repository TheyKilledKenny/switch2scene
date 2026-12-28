---
slug: "kaidockperf-bokalmaga"
title: "kaiDockPerf spinge le frequenze oltre il profilo dock in portatile"
description: "Il fork di bokalmaga aggiunge profili sperimentali per CPU, GPU e memoria. La prova con Final Fantasy VII Rebirth copre solo una combinazione."
date: "2026-12-20"
category: modding
projects: ["kaidockperf-bokalmaga"]
sources: ["https://github.com/bokalmaga/kaiDockPerf","https://github.com/bokalmaga/kaiDockPerf/commit/55b1e47dd734e467d7b7cc809c37b36bc6800476","https://www.reddit.com/r/switch2hacks/comments/1yonnvi/release_kaidockperf_fork_unlocked_switch_2/","https://github.com/bokalmaga/kaiDockPerf/releases/tag/v1.0.15-oc"]
cover: "images/covers/news/kaidockperf-bokalmaga.svg"
coverAlt: "kaiDockPerf — Profili in portatile"
---

Il fork di bokalmaga aggiunge profili sperimentali per CPU, GPU e memoria. La prova con Final Fantasy VII Rebirth copre solo una combinazione.

Il plugin permette ai giochi di usare il profilo dock sullo schermo integrato. Il fork annunciato il 19 dicembre espone una frequenza GPU fino a **1.389,75 MHz**. Nel test descritto da bokalmaga con Final Fantasy VII Rebirth la GPU era invece a **1.007,25 MHz**, con CPU a 1.702,4 MHz e memoria a 3.750 MHz. Il 20 dicembre sono state corrette alcune sovrapposizioni nei menu.

**Requisiti** · Switch 2 alimentata via cavo con kaiHEN 20261201.1, firmware 23.0.1.

La stabilità alla frequenza GPU massima resta da dimostrare. I profili sperimentali possono causare calore eccessivo e crash.

[Repository](https://github.com/bokalmaga/kaiDockPerf) · [Fonte 1](https://github.com/bokalmaga/kaiDockPerf/commit/55b1e47dd734e467d7b7cc809c37b36bc6800476) · [Fonte 2](https://www.reddit.com/r/switch2hacks/comments/1yonnvi/release_kaidockperf_fork_unlocked_switch_2/)

## Aggiornamento del 29 dicembre 2026 — Un pannello per controllare temperatura e batteria durante il gioco

Con la versione 1.0.15-oc del fork di bokalmaga si possono consultare i dati termici dal pannello Ultrahand senza uscire dal gioco. Il programma riconosce automaticamente anche i titoli della prima Switch eseguiti in retrocompatibilità.

Il profilo su batteria può interrompersi alla soglia di carica scelta. Le protezioni previste dal programma non eliminano i rischi di surriscaldamento e instabilità. Il pacchetto del 28 dicembre non comprende kaiHEN o Ultrahand.

[Fonte 1](https://github.com/bokalmaga/kaiDockPerf/releases/tag/v1.0.15-oc)
