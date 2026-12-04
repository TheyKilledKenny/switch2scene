---
slug: "iz2s-dualboot-kaihen"
title: "IZ2S 0.5.0: due ambienti homebrew sulla stessa Switch 2"
description: "DualBoot con kaiHEN, menu più rapido e supporto ai titoli Switch 1 compatibili."
date: "2026-12-04"
category: homebrew
featured: false
projects: ["iz2s","kaihen","nx2-brerun"]
sources: ["https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.5.0"]
---

Il 2 dicembre byizmysh ha pubblicato IZ2S Platform 0.5.0, con una novità importante: la possibilità di scegliere fra IZ2S e kaiHEN nello stesso ambiente homebrew.

## Due menu, non due sistemi operativi

Le modalità disponibili sono IZ2S, kaiHEN oppure entrambe. Il pannello PC gestisce la scelta e mantiene separate le cartelle delle applicazioni. La combinazione verificata dall’autore è kaiHEN 20261201.1 con protocollo HEN 14. Il menu può essere aperto anche attraverso titoli Switch 1 compatibili eseguiti su Switch 2.

La release include NX2 BreRun 0.9.0, già disponibile separatamente, e ottimizza la preparazione del caricamento e il rendering del menu. Il beneficio dipende dalla configurazione: non sono disponibili misure indipendenti.

Il termine DualBoot indica qui la scelta fra due ambienti homebrew, non l’avvio di due sistemi operativi o un nuovo exploit. Rimangono necessari un ambiente compatibile e il percorso di attivazione esistente; il firmware di riferimento della scena è 23.0.1, senza conferma di compatibilità con 23.5.0. La release contiene un archivio Linux e checksum; kaiHEN è distribuito separatamente. Le modifiche restano sperimentali e comportano rischi per dati e console.
