---
slug: "swap2-native"
title: "Swap2-Native: Giochi Switch 2 nativi su Android"
description: "Giochi Switch 2 nativi su Android"
date: "2026-12-18"
category: porting
featured: false
projects: ["swap2-native"]
sources: ["https://github.com/mamcjr/Swap2-Native","https://github.com/mamcjr/Swap2-Turnip","https://github.com/mamcjr/Swap2-Native/releases/tag/v0.2.7-beta"]
cover: "images/covers/news/swap2-native.svg"
coverAlt: "Swap2-Native — Giochi Switch 2 nativi su Android"
---

Fork di Banana Native con esecuzione ARM64 e NVN2 su Vulkan. Il progetto Turnip associato offre un driver Adreno personalizzato.

## Requisiti e limiti

Sperimentale, dump personale; prestazioni variabili, test dichiarati su due telefoni.

[Fonte originale](https://github.com/mamcjr/Swap2-Native)

[Fonte originale](https://github.com/mamcjr/Swap2-Turnip)

## Aggiornamento del 18 dicembre 2026 — beta 0.2.7

La beta introduce la conversione delle texture BC verso ASTC/EAC per GPU Mali e Xclipse. Per Pokopia 3.0.0 l'autore riferisce un risparmio di circa 900 MiB e un test su Redmi Note 12 Pro+ con Mali-G68 e driver PanVK, senza arresto per memoria insufficiente. Non è una garanzia di compatibilità generale: il README mantiene requisiti conservativi per Snapdragon e 12–16 GB di RAM. Android 13 o successivo, dump personale compatibile; non serve un firmware della console per l'esecuzione sul telefono. Nessun test indipendente verificato.

[Release beta 0.2.7](https://github.com/mamcjr/Swap2-Native/releases/tag/v0.2.7-beta)
