---
slug: "local-update-tool-cartucce"
title: "Local Update Tool: aggiornamenti locali e cartucce"
description: "Una prerelease sperimentale estende la selezione del titolo alla cartuccia inserita."
date: "2026-12-04"
category: homebrew
featured: false
projects: ["local-update-tool"]
sources: ["https://github.com/Kupie/local-update-tool/releases/tag/1.1.1", "https://github.com/Kupie/local-update-tool/commit/57eb0d94dfd0685374b4d73385a3a4885756495a"]
cover: "images/covers/news/local-update-tool-cartucce.svg"
coverAlt: "Local Update Tool — Aggiornamenti locali"
---

Il 3 dicembre il fork di Kupie ha pubblicato la prerelease 1.1.1 di Local Update Tool, che aggiunge la selezione della cartuccia inserita durante la ricezione di aggiornamenti locali. L'autore cita un test precedente con Pokopia, con aggiornamento installato sulla SD e avvio riuscito con cartuccia inserita.

Gli interventi sui metadati dei contenuti sono sperimentali e possono compromettere l'avvio o gli aggiornamenti. Non equivalgono a un bypass del firmware della console e non dimostrano la compatibilità con tutte le Game-Key Card.

## Aggiornamento del 6 dicembre: cosa fa la versione 1.1.0

La versione precedente, documentata nel commit del 2 dicembre, introduce un intervento sul requisito di versione di sistema registrato nei metadati degli aggiornamenti già ricevuti. Il codice verifica la modifica e prevede un tentativo di ripristino in caso di errore. Il firmware della console non viene modificato: un gioco che richiede realmente servizi o funzioni di un sistema più recente può comunque non avviarsi.

I test presenti nel repository simulano i servizi di sistema e non costituiscono una prova di compatibilità su hardware reale. Il test di Pokopia citato sopra riguarda invece una build precedente con supporto cartucce, non dimostra l'efficacia generale della modifica dei requisiti firmware. Non è confermato un nuovo firmware compatibile con kaiHEN.
