---
slug: "hozon-switch2"
title: "Hozon: i salvataggi viaggiano tra Switch 2 e PC"
description: "Sincronizzazione bidirezionale via LAN, gestione dei conflitti e backup dei salvataggi."
date: "2026-12-11"
category: homebrew
featured: false
projects: ["hozon-switch2"]
sources: ["https://github.com/969981/hozon-switch2/blob/main/README.md"]
cover: "images/covers/news/hozon-switch2.svg"
coverAlt: "Hozon — Sincronizzazione dei salvataggi"
---

Hozon vuole rendere più semplice continuare sul PC una partita iniziata sulla Switch 2. Il client NRO comunica via HTTP sulla rete locale con un server che espone una cartella di salvataggi. Non è un nuovo entrypoint: richiede kaiHEN già funzionante su firmware 23.0.1.

## Sincronizzazione e conflitti

Il client confronta la copia locale, quella sul PC e lo stato dell'ultima sincronizzazione. Se entrambe sono cambiate, chiede quale conservare. Il progetto documenta anche il supporto ai salvataggi e agli stati di RetroArch, copie di sicurezza prima della sovrascrittura e verifica hash dopo la scrittura.

## Attenzione ai salvataggi

L'autore avverte che errori, interruzioni o scelte sbagliate possono cancellare definitivamente i progressi. Fate copie indipendenti prima di usare Hozon e chiudete il gioco prima della sincronizzazione. Le protezioni descritte non costituiscono una garanzia; release binaria e test indipendenti non sono confermati.

[Repository e sorgenti](https://github.com/969981/hozon-switch2).
