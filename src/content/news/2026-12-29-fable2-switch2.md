---
slug: "fable2-switch2"
title: "Fable II su Switch 2: il porting nativo arriva alla revisione 0.1.21"
description: "Il progetto di nealcobu ricompila il gioco Xbox 360: l’autore riferisce 30–40 FPS a 720p nelle prime ore, ma non una campagna completa."
date: "2026-12-29"
category: porting
projects: ["fable2-switch2"]
sources: ["https://github.com/nealcobu-1989/Fable2-Switch2","https://github.com/nealcobu-1989/Fable2-Switch2/commit/223024d74170ef94233c5efb8de174d09f0498f0","https://github.com/nealcobu-1989/Fable2-Switch2/blob/223024d74170ef94233c5efb8de174d09f0498f0/docs/changelog-switch2.md"]
cover: "images/covers/news/fable2-switch2.svg"
coverAlt: "Fable II su Switch 2 — Primi test del porting nativo"
---

Albion torna su una console portatile, almeno nelle prime ore di gioco. Il progetto indipendente di **nealcobu** adatta a Switch 2 la ricompilazione di Fable II per la prima Switch realizzata da Ad0ky e StevensND. La revisione **0.1.21**, documentata nel commit del 29 dicembre, rinnova il menu iniziale usando gli elementi grafici della propria copia del gioco.

## Cosa funziona finora

Il README indica che un solo tester ha provato su una console il prologo a Bowerstone, i filmati, i menu, il salvataggio e il caricamento. In portatile, con la scena a 720p, lo sviluppatore riporta circa 30–40 FPS; nelle aree affollate si scende sotto 40. Non sono benchmark indipendenti né misure dell'intera campagna.

Le revisioni precedenti hanno corretto neve e artefatti geometrici, introdotto limiti di 30, 40 o 60 FPS e una modalità senza limite. Il menu prevede anche la gestione dei salvataggi e dodici lingue.

## Sorgenti, non un gioco pronto da scaricare

Servono Switch 2 con kaiHEN, una copia personale di Fable II Game of the Year per Xbox 360 e un ambiente Linux o WSL per la compilazione. Il firmware numerico non è indicato nel README. Il repository distribuisce i sorgenti, non il gioco né un NRO pronto.

Restano da verificare buona parte della campagna, i contenuti aggiuntivi e le prestazioni in dock. La compilazione degli shader può provocare brevi scatti. Non è un porting ufficiale.

[Repository e sorgenti](https://github.com/nealcobu-1989/Fable2-Switch2) · [Changelog](https://github.com/nealcobu-1989/Fable2-Switch2/blob/223024d74170ef94233c5efb8de174d09f0498f0/docs/changelog-switch2.md)
