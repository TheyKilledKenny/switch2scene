---
slug: "timesplitters-future-perfect-nx2"
title: "TimeSplitters Future Perfect su Switch 2"
description: "Ricompilazione Xbox originale"
date: "2026-12-17"
category: porting
featured: false
projects: ["timesplitters-future-perfect-nx2"]
sources: ["https://github.com/Pyro1992/tsfp-xbox-nx2","https://github.com/Pyro1992/tsfp-xbox-nx2/commit/c1ab250398c7aad6ee5a968f11594708eeb6486b","https://github.com/Pyro1992/tsfp-xbox-nx2/blob/c1ab250398c7aad6ee5a968f11594708eeb6486b/docs/switch2.md"]
cover: "images/covers/news/timesplitters-future-perfect-nx2.svg"
coverAlt: "TimeSplitters Future Perfect su Switch 2 — Ricompilazione Xbox originale"
---

Il progetto sperimenta la ricompilazione del gioco Xbox originale per Switch 2. L'autore dichiara 60 FPS; non abbiamo verificato indipendentemente il risultato o un binario pubblico. Richiede kaiHEN e file del gioco propri; firmware preciso non accertato.

## Fonti

- [Fonte originale](https://github.com/Pyro1992/tsfp-xbox-nx2)

## Aggiornamento del 19 dicembre 2026

Il [cambiamento del 14 dicembre](https://github.com/Pyro1992/tsfp-xbox-nx2/commit/c1ab250398c7aad6ee5a968f11594708eeb6486b) corregge il passaggio tra modalità portatile e TV. Ora il gioco adatta la risoluzione di uscita e la scala di rendering quando si inserisce o si toglie la console dal dock.

Il [test in modalità TV](https://github.com/Pyro1992/tsfp-xbox-nx2/blob/c1ab250398c7aad6ee5a968f11594708eeb6486b/docs/switch2.md) chiarisce cosa significano i **60 fps con uscita 4K**. La risoluzione interna varia durante la partita e lo schermo riceve un segnale a 60 Hz. I filmati introduttivi scendevano invece a 18 fps con scala al 300%. Il nuovo codice converte i fotogrammi alla risoluzione originale del video e lascia l’ingrandimento alla GPU. Il valore di 18 fps si riferisce alla prova precedente alla correzione.
