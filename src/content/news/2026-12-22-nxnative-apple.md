---
slug: "nxnative-apple"
title: "nxnative su Mac, come leggere le prove dei giochi Switch 2"
description: "Il progetto distingue fra giochi avviati e sequenze effettivamente provate. Le prove su Mac non certificano la stessa resa su iPhone o iPad."
date: "2026-12-22"
category: pc-accessori
projects: ["nxnative-apple"]
sources: ["https://github.com/seedds/nxnative","https://github.com/seedds/nxnative/commit/b0f82c2d90cb11139523ea7d0bae70ebb119dadc","https://github.com/seedds/nxnative/commit/155bc624bb3b3dc403469f6ff36f8e63072e19c2","https://github.com/azmasm/hermit/commit/3cec6f406d11b3c2002ac2a0076bb03b9be1f736"]
cover: "images/covers/news/nxnative-apple.svg"
coverAlt: "nxnative — Apple Silicon"
---

Il progetto distingue fra giochi avviati e sequenze effettivamente provate. Le prove su Mac non certificano la stessa resa su iPhone o iPad.

La tabella di nxnative permette di capire quanto è avanzato un test. Per **Assassin’s Creed Shadows** gli sviluppatori citano l’Animus Hub e la sequenza iniziale a Kyoto. Per **Back to the Dawn** riportano il titolo, la creazione del personaggio e l’introduzione.

Sono indicazioni utili per confrontare due build senza confondere il superamento del menu con la possibilità di portare a termine una campagna. Le prove citate riguardano la versione di sviluppo per Mac.

## Requisiti e limiti

Mac con Apple Silicon e copia personale del titolo. Il progetto documenta anche iPhone e iPad. Le prestazioni dipendono dal gioco e dal dispositivo. I risultati riportati sono degli sviluppatori.

[Fonte originale](https://github.com/seedds/nxnative)

## Aggiornamento del 30 dicembre 2026

Un [commit del 30 dicembre](https://github.com/seedds/nxnative/commit/b0f82c2d90cb11139523ea7d0bae70ebb119dadc) amplia la mappatura dei controller attraverso GameController su Mac e iOS: i paddle posteriori e il click del touchpad possono essere associati a comandi di gioco. Restano non assegnati di default; gli ingressi duplicati vengono filtrati. Si tratta di codice host, non di una modifica al firmware Switch 2, e non è una nuova release o una prova di prestazioni.

## Aggiornamento del 31 dicembre 2026 — Virtua Fighter 5 arriva al primo combattimento Arcade su Mac

Il nuovo profilo riguarda Virtua Fighter 5 R.E.V.O. World Stage versione Switch 2 1.12. Il 31 dicembre l'autore riferisce una prova su Mac M6 con 16 GB fino al combattimento Arcade Stage 1, con 1.140 stadi shader compilati senza errori. Hermit incorpora lo stesso profilo e il builder di nxnative, non costituisce un secondo test indipendente. Compatibilità iOS e partita completa non dimostrate; serve una copia personale del gioco.

[Fonte originale 1](https://github.com/seedds/nxnative/commit/155bc624bb3b3dc403469f6ff36f8e63072e19c2) · [Fonte originale 2](https://github.com/azmasm/hermit/commit/3cec6f406d11b3c2002ac2a0076bb03b9be1f736)
