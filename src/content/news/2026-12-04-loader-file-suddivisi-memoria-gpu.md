---
slug: "loader-file-suddivisi-memoria-gpu"
title: "nx2-flow 0.6.6, N Launcher e BreRun: più controllo su memoria e salvataggi"
description: "Novità per i file suddivisi, la memoria grafica e le copie dei salvataggi."
date: "2026-12-04"
category: loaders
featured: true
projects: ["nx2-flow","n-launcher","nx2-brerun","nx2-relink"]
sources: ["https://github.com/Olmectron/nx2-flow/releases/tag/v0.6.5","https://github.com/Olmectron/nx2-flow/releases/tag/v0.6.6","https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.30","https://github.com/byizmysh/nx2-brerun/releases/tag/v0.9.0","https://github.com/Olmectron/nx2-flow/pull/81","https://github.com/Olmectron/nx2-flow/pull/96","https://github.com/Olmectron/nx2-relink/pull/37"]
---

nx2-flow 0.6.5 introduce strumenti per estrarre, segmentare e ricomporre file, con ripresa dopo interruzione. La prerelease 0.6.6 aggiunge memoria GPU configurabile per gioco (32–512 MB o valore originale). Il supporto USB rimane limitato al rilevamento e a misure di lettura: non permette ancora di avviare giochi da USB.

N Launcher 0.0.30 integra il backend 0.6.4 di nx2-flow, con aggiornamento del modulo standin e recupero dei file orfani. NX2 BreRun 0.9.0 propone salvataggi account su microSD, separati per profilo e slot, con backup pre-avvio. Device saves e cache possono ancora arrivare al donor; il modulo SD diretto è solo a 64 bit.

## Sviluppi non ancora integrati

Le PR #81 e #96 di nx2-flow propongono rispettivamente backup datati dei salvataggi e validazioni delle strutture NUP. La PR #37 di nx2-relink propone una gestione alternativa delle allocazioni. Sono contributi in sviluppo, non garanzie di disponibilità nelle release. Conservate backup indipendenti.

**Aggiornamento del 4 dicembre:** la successiva prerelease 0.7.0 introduce la lettura da USB e PC con un fork kaiHEN aggiornato. Il limite USB descritto sopra riguarda la 0.6.6. Fonte: [release 0.7.0](https://github.com/Olmectron/nx2-flow/releases/tag/v0.7.0).
