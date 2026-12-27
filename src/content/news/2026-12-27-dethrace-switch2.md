---
slug: "dethrace-switch2"
title: "Carmageddon su Switch 2, il port di Dethrace corregge i vuoti nell’audio"
description: "Con il primo adattamento di Dethrace il suono si interrompeva a tratti anche lasciando l’auto ferma. Il kit di Paskale84 modifica la gestione dell’audio per eliminare quelle brevi pause."
date: "2026-12-27"
category: porting
projects: ["dethrace-switch2"]
sources: ["https://github.com/Paskale84/dethrace-switch2-kit","https://github.com/Paskale84/dethrace-switch2-kit/commit/bbd6486fb6a8139dd2f1357cf3c778bbaa0b21d8"]
cover: "images/covers/news/dethrace-switch2.svg"
coverAlt: "Dethrace per Switch 2 — Carmageddon e audio a 48 kHz"
---

Con il primo adattamento di Dethrace il suono si interrompeva a tratti anche lasciando l’auto ferma. Il kit di Paskale84 modifica la gestione dell’audio per eliminare quelle brevi pause.

## Carmageddon e audio a 48 kHz

Il progetto parte dal port per la prima Switch e interviene sulla produzione del suono a 48 kHz. Nella documentazione aggiornata l’autore riferisce che il gioco gira su Switch 2 reale con audio pulito.

## Requisiti e limiti

Servono kaiHEN, i dati della propria copia di Carmageddon e la compilazione del programma a partire dai sorgenti. Il kit non specifica una versione minima del firmware.

Il repository del 27 dicembre distribuisce le modifiche e gli script. Non offre un eseguibile pronto. La prova dichiarata non certifica il funzionamento di tutte le gare.

[Documentazione](https://github.com/Paskale84/dethrace-switch2-kit) · [Aggiornamento del progetto](https://github.com/Paskale84/dethrace-switch2-kit/commit/bbd6486fb6a8139dd2f1357cf3c778bbaa0b21d8)
