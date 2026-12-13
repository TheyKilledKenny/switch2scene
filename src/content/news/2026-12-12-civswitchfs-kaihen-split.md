---
slug: "civswitchfs-kaihen-split"
title: "CivSwitchFS Split: Salvataggio e payload separati"
description: "Il fork di CivSwitchFS integra la catena kaiHEN derivata dal lavoro di s8n e separa il salvataggio persistente dal payload su microSD."
date: "2026-12-12"
category: jailbreak
featured: false
projects: ["civswitchfs-kaihen-split"]
sources: ["https://github.com/LananaHWP/CivSwitchFS-Kaihen-Split","https://github.com/ItsNerisma/CivSwitchFS","https://github.com/s8n/CivSwitchFS-kaiHEN","https://github.com/LananaHWP/Civ-Autoloader-Split"]
cover: "images/covers/news/civswitchfs-kaihen-split.svg"
coverAlt: "CivSwitchFS Split: Salvataggio e payload separati"
---

Il fork di CivSwitchFS integra la catena kaiHEN derivata dal lavoro di s8n e separa il salvataggio persistente dal payload su microSD. Introduce attesa del montaggio della scheda e correzioni dei buffer. Gli aggiornamenti del payload non richiedono la ricostruzione dell'intero salvataggio.

## Requisiti

Firmware 23.0.1, Civilization VII 1.0.0 fisico, kaiHEN 20261201/.1; accesso iniziale già funzionante.

## Limiti

Catena in test, rischio brick esplicitamente dichiarato. Non è un nuovo exploit per firmware recenti né un CFW permanente.

## Fonti

- [Repository e sorgenti](https://github.com/LananaHWP/CivSwitchFS-Kaihen-Split)
- [Progetto a monte](https://github.com/ItsNerisma/CivSwitchFS)
- [Progetto a monte](https://github.com/s8n/CivSwitchFS-kaiHEN)

## Aggiornamento del 13 dicembre 2026

Il fork Civ-Autoloader-Split modifica esclusivamente l'installer NRO per Switch 1 affinché installi il salvataggio Split. Le varianti ESP32, Linux e Switch 2 restano quelle upstream. Il firmware di riferimento resta 23.0.1 con Civilization VII fisico 1.0.0; non è una nuova escalation.

[Dettagli](https://github.com/LananaHWP/Civ-Autoloader-Split).
