---
slug: "iz2s-cardputer-adv"
title: "IZ2S ADV: un piccolo Cardputer per la scena Switch 2"
description: "Firmware per M5Stack Cardputer ADV che integra il loader IZ2S e kaiHEN con il percorso di attivazione già esistente. Installer per Windows, Linux e macOS."
date: "2026-12-29"
category: pc-accessori
projects: ["iz2s-cardputer-adv"]
sources: ["https://github.com/byizmysh/IZ2S-Cardputer-ADV","https://github.com/byizmysh/IZ2S-Cardputer-ADV/releases/tag/v0.7.0","https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.7.0","https://github.com/byizmysh/IZ2S-Cardputer-ADV/releases/tag/v0.7.1"]
cover: "images/covers/news/iz2s-cardputer-adv.svg"
coverAlt: "IZ2S ADV — Loader su Cardputer ADV"
---

Il 28 dicembre byizmysh ha pubblicato IZ2S ADV 0.7.0, firmware per M5Stack Cardputer ADV. Il piccolo dispositivo con schermo e tastiera integra il percorso di attivazione di IZ2S e kaiHEN già disponibile per Civilization VII. Non si tratta di un nuovo exploit o di un jailbreak persistente.

## Un accessorio dedicato

La release GitHub comprende installer per Windows x64, macOS, Linux x64 e ARM64, oltre ai checksum. Il pacchetto microSD per la console resta separato: IZ2S Platform 0.7.0 include il fork kaiHEN 20261219.1 di SeanHeuc, BreRun 1.3 e Cheese 1.0.

Il progetto indica Civilization VII 1.0.0 come requisito; il firmware di riferimento del percorso esistente è 23.0.1. Non ci sono prove di compatibilità con 23.5.0 o 23.6.0. La prima installazione può cancellare i dati del Cardputer, quindi l’autore raccomanda il backup. Non abbiamo effettuato test indipendenti.

[Release ufficiale](https://github.com/byizmysh/IZ2S-Cardputer-ADV/releases/tag/v0.7.0) · [IZ2S Platform 0.7.0](https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.7.0)

## Aggiornamento del 30 dicembre 2026 — IZ2S ADV 0.7.1

Il README del tag 0.7.1 elenca i nuovi installer per Windows, macOS e Linux. La documentazione rimanda però ancora al pacchetto console 0.7.0 con il fork kaiHEN del 19 dicembre: non è quindi possibile dare per confermata la compatibilità dell'ADV con il nuovo kaiHEN ufficiale soltanto dalla numerazione. Gli asset non sono stati verificati direttamente. Conservare un backup prima di aggiornare.

[Fonte originale](https://github.com/byizmysh/IZ2S-Cardputer-ADV/releases/tag/v0.7.1)

## Precisazione del 30 dicembre 2026 — note e asset della release

Le note di rilascio del 29 dicembre (22:16 UTC) dichiarano compatibilità con il kaiHEN ufficiale 1.0.0 mediante verifiche strutturali anziché il confronto con un'unica dimensione e hash. La release elenca quattro archivi desktop e SHA256SUMS.txt. Il README continua a riferirsi al pacchetto console 0.7.0, distribuito separatamente: la compatibilità è quindi dichiarata dall'autore, non verificata su hardware da noi. Nessun supporto dimostrato a firmware ulteriori.

[Release ufficiale 0.7.1](https://github.com/byizmysh/IZ2S-Cardputer-ADV/releases/tag/v0.7.1)
