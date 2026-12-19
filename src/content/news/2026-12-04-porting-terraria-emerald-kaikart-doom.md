---
slug: "porting-terraria-emerald-kaikart-doom"
title: "Terraria, Mario Kart Wii, DOOM e altri porting nativi"
description: "Nuovi progetti e release per giocare su Switch 2 usando le proprie copie originali."
date: "2026-12-04"
category: porting
featured: false
projects: ["terraria2nx2","emerald-nx","kaikart","izdoom","psp2i-switch2","sonic-riders-rebuilt"]
sources: ["https://github.com/o-synapse/terrabuilder-nx2","https://github.com/WolfThatMoos/emerald-nx/releases/tag/v0.5.0-switch2","https://github.com/6rimson/KaiKart/releases/tag/v0.5.0","https://github.com/byizmysh/IZDOOM/releases/tag/v0.2.0","https://github.com/Prlxd/psp2i-switch2-port/releases/tag/v0.9.92","https://github.com/teclilla18/sonic-riders-recomp/releases/tag/v0.12.1","https://github.com/6rimson/KaiKart/commit/a46f5e75c78cbfbad4f9feadbc85c5919de070dc","https://github.com/6rimson/KaiKart/commit/ed4a133dd9a6580d1a9653996f44e488ce15c96c"]
cover: "images/covers/news/porting-terraria-emerald-kaikart-doom.svg"
coverAlt: "Porting nativi — Terraria, Mario Kart Wii e DOOM"
---

## 🎮 Terraria2NX2

La pipeline pubblicata il 3 dicembre usa Mono AOT e FNA per adattare Terraria Linux 1.4.5.8 a Switch 2, con firmware 23.0.1 e kaiHEN. L'autore dichiara 60 FPS normalmente, ma cali persistenti a 15 dopo alcune operazioni. Nessun NRO pronto distribuito; il multiplayer non è chiarito.

Emerald NX 0.5.0-switch2 (2 dicembre) propone un mondo voxel e battaglie HD. KaiKart 0.5.0 (26 novembre) è invece una ricompilazione di Mario Kart Wii, con supporto Retro Rewind e disco PAL originale. I risultati prestazionali dichiarati non sono verifiche indipendenti.

IZDOOM 0.2.0 passa a un NRO ARM64 autonomo, con nove mappe e audio OPL. Phantasy Star Portable 2 Infinity 0.9.92 (4 dicembre) aggiunge il supporto alla versione giapponese, oltre alla variante inglese e alla modalità Multi in solitaria introdotta nelle versioni precedenti.

Sonic Riders Rebuilt 0.12.1 aggiorna chat e crossplay; tutti i dispositivi devono usare la stessa versione. I progetti non distribuiscono attraverso questo sito giochi o asset originali.

## Aggiornamento del 18 dicembre 2026

Il commit del 16 dicembre porta il codice a 0.5.3: avvio più rapido e salvataggio delle impostazioni Config.toml sulla scheda, secondo il messaggio dell'autore. Retro Rewind 6.14.0; binari non verificati.

[Fonte](https://github.com/6rimson/KaiKart/commit/a46f5e75c78cbfbad4f9feadbc85c5919de070dc).

## Aggiornamento del 19 dicembre 2026 — KaiKart ritrova l’audio in gara

Con la [versione 0.5.4](https://github.com/6rimson/KaiKart/commit/ed4a133dd9a6580d1a9653996f44e488ce15c96c) del 18 dicembre torna il sonoro durante le corse di Mario Kart Wii. Lo sviluppatore segnala anche passaggi più fluidi tra una gara e l’altra. Per chi usa la mod Retro Rewind, la versione indicata ora è la **6.14.3**. Chi gioca con il solo Mario Kart Wii può farne a meno.

Il tag è pubblico. Non abbiamo provato il porting su console né misurato i tempi di caricamento.
