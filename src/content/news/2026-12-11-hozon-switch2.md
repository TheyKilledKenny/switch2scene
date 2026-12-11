---
slug: "hozon-switch2"
title: "Hozon: chiarimento sui due repository"
description: "Due repository descrivono lo stesso strumento di sincronizzazione: la scheda Hozon resta unica."
date: "2026-12-11"
category: homebrew
featured: false
projects: ["hozon"]
sources: ["https://github.com/969981/hozon-switch2/blob/main/README.md","https://github.com/theOcarinaGuy/hozon-switch2/releases/tag/v0.2.4"]
cover: "images/covers/news/hozon-switch2.svg"
coverAlt: "Hozon — Sincronizzazione dei salvataggi"
---

**Nota dell’11 dicembre 2026:** il repository 969981/hozon-switch2 ripropone la documentazione di Hozon, già trattato il 30 novembre. Non è accertato il rapporto formale tra i due repository né un nuovo sviluppo autonomo. La scheda collegata a questo articolo raccoglie le informazioni sul progetto originale, la cui release 0.2.4 è già pubblica.

Hozon vuole rendere più semplice continuare sul PC una partita iniziata sulla Switch 2. Il client NRO comunica via HTTP sulla rete locale con un server che espone una cartella di salvataggi. Non è un nuovo entrypoint: richiede kaiHEN già funzionante su firmware 23.0.1.

## Sincronizzazione e conflitti

Il client confronta la copia locale, quella sul PC e lo stato dell'ultima sincronizzazione. Se entrambe sono cambiate, chiede quale conservare. Il progetto documenta anche il supporto ai salvataggi e agli stati di RetroArch, copie di sicurezza prima della sovrascrittura e verifica hash dopo la scrittura.

## Attenzione ai salvataggi

L'autore avverte che errori, interruzioni o scelte sbagliate possono cancellare definitivamente i progressi. Fate copie indipendenti prima di usare Hozon e chiudete il gioco prima della sincronizzazione. Le protezioni descritte non costituiscono una garanzia; non sono confermati nuovi binari per il secondo repository né test indipendenti.

[Repository e sorgenti](https://github.com/969981/hozon-switch2).
