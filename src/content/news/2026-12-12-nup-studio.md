---
slug: "nup-studio"
title: "NUP Studio: Gestione NUP su macOS"
description: "Gestione NUP su macOS. Applicazione SwiftUI per contenitori NUP del progetto a55uka/nup."
date: "2026-12-12"
category: pc-accessori
featured: false
projects: ["nup-studio"]
sources: ["https://github.com/darkuser89/NUP-NX2","https://github.com/darkuser89/NUP-NX2/commit/6f5a4d842cbccfa8f21dd0979f044cc188b3e1c1","https://github.com/darkuser89/NUP-NX2/releases/tag/v1.5.13","https://github.com/darkuser89/NUP-NX2/releases/tag/v1.5.14","https://github.com/darkuser89/NUP-NX2/releases/tag/v1.7.4","https://github.com/darkuser89/NUP-NX2/commit/6d6fa79dffd42ec93474569a6e3d44b69d7e15da"]
cover: "images/covers/news/nup-studio.svg"
coverAlt: "NUP Studio — Gestione NUP su macOS"
---

Applicazione SwiftUI per contenitori NUP del progetto a55uka/nup. Permette di esplorare pacchetti, modificare metadati, verificare SHA-256 e diagnosticare errori. Le riparazioni non ricostruiscono contenuti danneggiati inventando dati.

## Requisiti

Mac Apple Silicon, macOS 14 o successivo.

## Limiti e disponibilità

App firmata ad hoc, non notarizzata; nessuna garanzia di recupero dei dati corrotti. Le informazioni provengono dalla documentazione dell'autore; non abbiamo effettuato test indipendenti.

## Fonti

- [Repository e documentazione originale](https://github.com/darkuser89/NUP-NX2)

## Aggiornamento del 24 dicembre 2026 — La stima della compressione diventa facoltativa

Nel codice della 1.5.10 per Mac con chip Apple si può chiedere una stima del livello Zstandard quando serve. Chi sta solo consultando il contenitore può evitare il calcolo. La modifica è documentata nel codice del 24 dicembre, senza una verifica del pacchetto binario.

[Fonte 1](https://github.com/darkuser89/NUP-NX2/commit/6f5a4d842cbccfa8f21dd0979f044cc188b3e1c1)

## Aggiornamento del 27 dicembre 2026 — Controlli sui DLC e sui dati mancanti

NUP Studio 1.5.13 per Mac con chip Apple riconosce le cartelle DLC vuote duplicate nelle tabelle aggiunte a un archivio. Propone la riparazione solo quando riesce ad associare ogni voce senza ambiguità. In caso di conflitto lascia il file invariato.

Nella libreria un clic sul simbolo giallo mostra quali informazioni mancano. Si possono compilare a mano oppure recuperare dall’archivio. La versione del 27 dicembre richiede macOS 14 o successivo.

[Fonte 1](https://github.com/darkuser89/NUP-NX2/releases/tag/v1.5.13)

## Aggiornamento del 27 dicembre 2026 — Rinominare i file sul NAS senza ricopiarli

La versione 1.5.14 del 27 dicembre permette di rinominare archivi NUP e cartelle dei giochi anche su condivisioni SMB che non supportano la rinomina esclusiva. I dati dei giochi restano al loro posto sul NAS.

Se il server assegna un nuovo identificativo al file, NUP Studio controlla se può ancora annullare la modifica. Salta i nomi già occupati e i file cambiati dopo la visualizzazione dell’anteprima.

[Fonte 1](https://github.com/darkuser89/NUP-NX2/releases/tag/v1.5.14)

## Aggiornamento del 30 dicembre 2026 — La 1.7.4 protegge gli originali e migliora la gestione dei NAS

La release del 30 dicembre alle 05:49 UTC (build 67) migliora l'annullamento delle rinomine su SMB e verifica con SHA-256 le copie modificate se i timestamp non coincidono. Le riparazioni rifiutano associazioni ambigue tra gioco base e DLC; se cambia la cartella di destinazione durante la conversione in serie, l'originale viene conservato. Migliorano inoltre la gestione della coda e l'aggiornamento dei metadati offline. La modalità di riparazione automatica può modificare anche identificativi inseriti manualmente: è disponibile la modalità sola lettura. Il pacchetto ZIP con checksum è pubblicato per Apple Silicon, macOS 14 o successivo. Non abbiamo eseguito i test di regressione o verificato la firma del binario.

[Release 1.7.4](https://github.com/darkuser89/NUP-NX2/releases/tag/v1.7.4) · [Fonte 2](https://github.com/darkuser89/NUP-NX2/commit/6d6fa79dffd42ec93474569a6e3d44b69d7e15da)
