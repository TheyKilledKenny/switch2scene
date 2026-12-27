---
slug: "rpynx-switch2"
title: "Un nuovo port di Ren’Py per Switch 2 punta alle visual novel a 1080p"
description: "Tiomehsh ha pubblicato i sorgenti di rpynx-switch2, un port di rpynx per leggere visual novel create con Ren’Py. Il menu in cinese semplificato consente di scegliere il gioco e tornare alla libreria al termine della sessione."
date: "2026-12-27"
category: porting
projects: ["rpynx-switch2"]
sources: ["https://github.com/Tiomehsh/rpynx-switch2","https://github.com/Tiomehsh/rpynx-switch2/commit/2ef66febb00f4861c4e1a979bbd81b2953c9ca33","https://github.com/Tiomehsh/rpynx-switch2/releases/tag/v1.0.0"]
cover: "images/covers/news/rpynx-switch2.svg"
coverAlt: "rpynx-switch2 — Visual novel a 1080p"
---

Tiomehsh ha pubblicato i sorgenti di rpynx-switch2, un port di rpynx per leggere visual novel create con Ren’Py. Il menu in cinese semplificato consente di scegliere il gioco e tornare alla libreria al termine della sessione.

## Visual novel a 1080p

La documentazione aggiornata il 27 dicembre indica Ren’Py 8.5.3 e Python 3.12.8. Il programma richiede una modalità a 120 Hz con frequenza variabile. Questo dato descrive il segnale richiesto al display e non garantisce 120 fotogrammi al secondo in ogni gioco.

## Requisiti e limiti

Il progetto deriva da rpynx di nixentric ed è distinto da rpynx2. Servono un ambiente homebrew e una copia legittima senza DRM della visual novel. Il firmware minimo non è indicato.

Il progetto descrive un menu a 1080p e il supporto alla tastiera di sistema. Non risultano prove indipendenti sulla compatibilità dei singoli titoli.

[Documentazione](https://github.com/Tiomehsh/rpynx-switch2) · [Aggiornamento del progetto](https://github.com/Tiomehsh/rpynx-switch2/commit/2ef66febb00f4861c4e1a979bbd81b2953c9ca33)

## Aggiornamento del 27 dicembre 2026

La release v1.0.0, pubblicata il 27 dicembre, offre un archivio ZIP per la microSD, il launcher e il runtime NRO separati e un file di checksum SHA-256. La documentazione richiede la modalità homebrew a memoria completa; la modalità applet non dispone di memoria sufficiente.

[Release v1.0.0](https://github.com/Tiomehsh/rpynx-switch2/releases/tag/v1.0.0)
