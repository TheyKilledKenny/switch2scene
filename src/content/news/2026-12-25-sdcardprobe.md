---
slug: "sdcardprobe"
title: "SDCardProbe misura la latenza della microSD su Switch 2"
description: "Due microSD con la stessa velocità dichiarata possono impiegare tempi diversi per leggere tanti piccoli file. SDCardProbe 1.2.0 misura anche questa differenza direttamente sulla console."
date: "2026-12-25"
category: homebrew
projects: ["sdcardprobe"]
sources: ["https://github.com/kazumogux/sd-card-probe-ns2","https://github.com/kazumogux/sd-card-probe-ns2/commit/024b98c770d4cc26170d49a99eaa496d4568bdab","https://github.com/kazumogux/sd-card-probe-ns2/commit/c9912adaab74bbeac9e23a925332ac25cc7aa018","https://github.com/kazumogux/sd-card-probe-ns2/releases/tag/v2.0.0"]
cover: "images/covers/news/sdcardprobe.svg"
coverAlt: "SDCardProbe — Quanto risponde la microSD?"
---

Due microSD con la stessa velocità dichiarata possono impiegare tempi diversi per leggere tanti piccoli file. SDCardProbe 1.2.0 misura anche questa differenza direttamente sulla console.

## Quanto risponde la microSD?

Oltre alla capacità e alle velocità sequenziali, il programma misura il tempo richiesto da 2.000 letture casuali da 4 KiB. Nelle prove del 24 dicembre, le schede sotto i 300 microsecondi di media hanno dato risultati migliori all’avvio di kaiHEN tramite Civilization VII rispetto a quelle sopra i 600.

## Che cosa serve

Il programma richiede una Switch 2 con kaiHEN già funzionante. Il firmware di riferimento è 23.0.1. Per misurare la scrittura crea un file temporaneo da 256 MiB sulla scheda.

Il confronto comprende appena 5–10 tentativi per scheda. I tempi osservati non bastano a prevedere il successo di un avvio né a certificare la sicurezza di una microSD.

[Documentazione del progetto](https://github.com/kazumogux/sd-card-probe-ns2)

## Aggiornamento del 27 dicembre 2026 — Un istogramma per capire quando la scheda rallenta

La media da sola può nascondere poche letture molto lente. Il codice della 2.0.0 aggiunge un istogramma della latenza e grafici che si aggiornano durante la prova. La nuova interfaccia si controlla anche con il touchscreen ed è disponibile in inglese e giapponese.

L’autore ha pubblicato il 26 dicembre immagini che dichiara di aver acquisito su console. Il campione di avvii di kaiHEN rimane limitato. I grafici non consentono di prevedere l’esito di ogni avvio.

[Fonte 1](https://github.com/kazumogux/sd-card-probe-ns2/commit/024b98c770d4cc26170d49a99eaa496d4568bdab) · [Fonte 2](https://github.com/kazumogux/sd-card-probe-ns2/commit/c9912adaab74bbeac9e23a925332ac25cc7aa018)

## Aggiornamento del 27 dicembre 2026 — Versione 2.0.0

La versione con i grafici in tempo reale è ora disponibile anche in formato ZIP. Il risultato di una singola misurazione va interpretato insieme alle variazioni della latenza.

[Versione 2.0.0 su GitHub, 26 dicembre 2026](https://github.com/kazumogux/sd-card-probe-ns2/releases/tag/v2.0.0)
