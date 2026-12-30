---
slug: "warmswitch"
title: "WarmSwitch aggiunge un filtro notturno regolabile ai giochi di Switch 2"
description: "WarmSwitch 1.0.0 permette di scegliere una tonalità più calda per lo schermo durante il gioco. Un’app regola il filtro applicato dal plugin."
date: "2026-12-29"
category: homebrew
projects: ["warmswitch"]
sources: ["https://github.com/hpr/warmswitch","https://github.com/hpr/warmswitch/releases/tag/v1.0.0","https://github.com/hpr/warmswitch/commit/43549073a7a408430a0e88541658d515c8191bc3","https://github.com/hpr/warmswitch/releases/tag/v43549073a7a4"]
cover: "images/covers/news/warmswitch.svg"
coverAlt: "WarmSwitch — Colori più caldi in partita"
---

WarmSwitch 1.0.0 permette di scegliere una tonalità più calda per lo schermo durante il gioco. Un’app regola il filtro applicato dal plugin.

## Colori più caldi in partita

Il cambiamento si nota anche passando dalla partita ai comandi di sistema. Per evitare problemi grafici il filtro si spegne nella schermata di blocco, nelle impostazioni rapide, durante la regolazione del volume e nel menu di spegnimento.

## Requisiti e limiti

Il pacchetto contiene il modulo e il programma di configurazione per kaiHEN.

La tinta rossa simula la modalità notturna dei telefoni. L’autore precisa che la resa differisce da quella di Android.

[Documentazione](https://github.com/hpr/warmswitch) · [Versione 1.0.0](https://github.com/hpr/warmswitch/releases/tag/v1.0.0)

## Aggiornamento del 31 dicembre 2026 — Il filtro passa anche da Ultrahand

Il 30 dicembre hpr ha aggiunto un overlay Ultrahand con interruttore e cursore della tonalità. L'app homebrew e l'overlay condividono la stessa scala di 16 preset; il plugin restituisce il controllo a Ultrahand quando si usa la combinazione di apertura del menu. Il pulsante GameChat non è gestibile direttamente dal modulo di sistema, secondo l'autore. La release identificata dal commit contiene ZIP, NRO e NSO; l'overlay OVL non è elencato separatamente fra gli asset e non ne abbiamo verificato la presenza nello ZIP. Serve kaiHEN; firmware preciso e prove hardware della nuova revisione non confermati.

[Fonte 1](https://github.com/hpr/warmswitch/commit/43549073a7a408430a0e88541658d515c8191bc3) · [Fonte 2](https://github.com/hpr/warmswitch/releases/tag/v43549073a7a4)
