---
slug: "openscreamer-switch2"
title: "Screamer e Screamer 2 su Switch 2, pubblicato il kit per compilare il port"
description: "Paskale84 ha pubblicato le modifiche necessarie per compilare OpenScreamer su Switch 2. Il progetto riguarda i primi due capitoli della serie di corse arcade per PC."
date: "2026-12-27"
category: porting
projects: ["openscreamer-switch2"]
sources: ["https://github.com/Paskale84/openscreamer-switch2-kit","https://github.com/Paskale84/openscreamer-switch2-kit/commit/8059a0b07342dd81f2b9244e9102c7e9078789b2","https://github.com/Paskale84/openscreamer-switch2-kit-vulkan-65k","https://github.com/Paskale84/openscreamer-switch2-kit-vulkan-65k/commit/92ca4da57d07968a0546f1075d29f9c7baafc094"]
cover: "images/covers/news/openscreamer-switch2.svg"
coverAlt: "OpenScreamer per Switch 2 — Due classici delle corse"
---

Paskale84 ha pubblicato le modifiche necessarie per compilare OpenScreamer su Switch 2. Il progetto riguarda i primi due capitoli della serie di corse arcade per PC.

## Due classici delle corse

Il kit adatta il progetto OpenScreamer di ItsDanik e automatizza la compilazione. L’autore dichiara di aver eseguito il programma su una console reale. Non sono disponibili misure indipendenti sulla fluidità dei due giochi.

## Requisiti e limiti

Sono richiesti kaiHEN e i dati della propria copia originale. La procedura di compilazione presuppone Linux o WSL con Docker.

Al 27 dicembre il repository contiene gli script e le modifiche al codice. Il pacchetto non comprende un eseguibile già pronto né i dati dei giochi.

[Documentazione](https://github.com/Paskale84/openscreamer-switch2-kit) · [Aggiornamento del progetto](https://github.com/Paskale84/openscreamer-switch2-kit/commit/8059a0b07342dd81f2b9244e9102c7e9078789b2)

## Aggiornamento del 29 dicembre 2026 — Una variante Vulkan per i 65.000 colori di Screamer 2

Il kit separato di Paskale84 usa la GPU per disegnare la pista a 1280 × 800. L’autore indica circa 60 fps su console, con filtraggio delle texture e vibrazione direzionale. Il pannello degli strumenti resta a 256 colori.

La variante richiede kaiHEN, i dati originali e una compilazione con Docker su Linux o WSL. Il repository contiene patch e strumenti. Il primo Screamer non è stato provato.

[Fonte 1](https://github.com/Paskale84/openscreamer-switch2-kit-vulkan-65k) · [Fonte 2](https://github.com/Paskale84/openscreamer-switch2-kit-vulkan-65k/commit/92ca4da57d07968a0546f1075d29f9c7baafc094)
