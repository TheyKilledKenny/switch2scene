---
slug: "ouncecontrol"
title: "OunceControl porta i controller PlayStation e Xbox su Switch 2"
description: "Avete un DualSense o un controller Xbox in casa? OunceControl punta a farli usare su Switch 2 insieme ad altri pad, con un massimo dichiarato di quattro dispositivi. Il primo codice pubblico risale al 26 dicembre."
date: "2026-12-26"
category: homebrew
projects: ["ouncecontrol"]
sources: ["https://github.com/rushinzz/OunceControl","https://github.com/rushinzz/OunceControl/commit/17d4050b240ebb7d04a636d019136bec1157d655","https://github.com/rushinzz/OunceControl/releases/tag/v1.0.0","https://github.com/rushinzz/OunceControl/blob/fb74b4f85dc64eb44ace992eff369e03047b61e8/README.md","https://github.com/rushinzz/OunceControl/releases/tag/v1.0.1","https://github.com/wouhliss/OunceControl/releases/tag/v1.0.2-beta.1","https://github.com/rushinzz/OunceControl/commit/13107efe27e4fcd2da361255ad62a5ea21fee5f0","https://github.com/wouhliss/OunceControl/commit/6597f1611804cf396ca860f1e0b84e30e87b5fd7"]
cover: "images/covers/news/ouncecontrol.svg"
coverAlt: "OunceControl — Fino a quattro controller"
---

Avete un DualSense o un controller Xbox in casa? OunceControl punta a farli usare su Switch 2 insieme ad altri pad, con un massimo dichiarato di quattro dispositivi. Il primo codice pubblico risale al 26 dicembre.

## Fino a quattro controller

Il progetto di rushinzz gestisce collegamenti USB, Bluetooth e ricevitori a 2,4 GHz. I profili permettono di rimappare i tasti. Una schermata di prova mostra il movimento degli stick e la risposta dei grilletti. Il supporto al giroscopio dipende dal modello.

## Che cosa serve

Serve una versione recente di kaiHEN. Il firmware di riferimento è 23.0.1. La compatibilità dei singoli controller va controllata nella documentazione.

Per ora la vibrazione funziona nelle prove e negli homebrew compatibili. Nei giochi commerciali resta esclusa, così come il risveglio della console tramite controller Bluetooth di terze parti. Non abbiamo testato i pad su console.

[Documentazione del progetto](https://github.com/rushinzz/OunceControl)

[Fonte 1](https://github.com/rushinzz/OunceControl/commit/17d4050b240ebb7d04a636d019136bec1157d655)

## Aggiornamento del 27 dicembre 2026 — Versione 1.0.0

Il primo pacchetto pubblico è destinato a kaiHEN. La compatibilità con un controller dipende anche dal modello e dal tipo di collegamento.

[Versione 1.0.0 su GitHub, 26 dicembre 2026](https://github.com/rushinzz/OunceControl/releases/tag/v1.0.0)

## Aggiornamento del 27 dicembre 2026 — Come cambiano i grilletti da un pad all’altro

Su DualShock 3 via USB e sui controller Xbox 360 e XInput compatibili, OunceControl legge la corsa dei grilletti analogici. Puoi regolare la soglia di attivazione dal 5% al 90%. Su DualSense puoi anche scegliere fra tre profili di resistenza, Off, Click e Rigid. Queste opzioni riguardano il controller. La risposta progressiva dell’acceleratore o del freno dipende dal gioco.

[Controller e profili documentati da rushinzz](https://github.com/rushinzz/OunceControl/blob/fb74b4f85dc64eb44ace992eff369e03047b61e8/README.md)

## Aggiornamento del 30 dicembre 2026 — Xbox Nano e una beta da un fork

Il progetto originale di rushinzz ha pubblicato la 1.0.1 il 28 dicembre alle 23:48 UTC, aggiungendo Xbox Nano via USB e Bluetooth LE, con indicazione della batteria in modalità wireless ma senza vibrazione. Il fork di wouhliss ha pubblicato la 1.0.2-beta.1 il 30 dicembre, con archivio ZIP e checksum. La documentazione del fork indica il firmware 23.0.1 e avverte di non usarlo con giochi caricati da USB tramite nx2-flow: la ricerca dei controller cablati può interrompere il collegamento al disco e causare un crash. Nessun test indipendente.

[Fonte 1](https://github.com/rushinzz/OunceControl/releases/tag/v1.0.1) · [Fonte 2](https://github.com/wouhliss/OunceControl/releases/tag/v1.0.2-beta.1) · [Fonte 3](https://github.com/rushinzz/OunceControl/commit/13107efe27e4fcd2da361255ad62a5ea21fee5f0) · [Fonte 4](https://github.com/wouhliss/OunceControl/commit/6597f1611804cf396ca860f1e0b84e30e87b5fd7)
