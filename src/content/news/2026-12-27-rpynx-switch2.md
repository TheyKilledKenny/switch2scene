---
slug: "rpynx-switch2"
title: "Un nuovo port di Ren’Py per Switch 2 punta alle visual novel a 1080p"
description: "Il port di Ren’Py per le visual novel su Switch 2 aggiunge sei temi e ottimizza la visualizzazione di immagini e video nei sorgenti."
date: "2026-12-27"
category: porting
projects: ["rpynx-switch2"]
sources: ["https://github.com/Tiomehsh/rpynx-switch2","https://github.com/Tiomehsh/rpynx-switch2/commit/2ef66febb00f4861c4e1a979bbd81b2953c9ca33","https://github.com/Tiomehsh/rpynx-switch2/releases/tag/v1.0.0","https://github.com/Tiomehsh/rpynx-switch2/releases/tag/v1.1.0","https://github.com/Tiomehsh/rpynx-switch2/commit/20502e707b07787eb56578395bc1bf59e67d1f1b","https://github.com/Tiomehsh/rpynx-switch2/commit/8d5df6db559ca337d0996898af62d905cc1551ce","https://github.com/Tiomehsh/rpynx-switch2/releases/tag/v1.1.1","https://github.com/Tiomehsh/rpynx-switch2/commit/e9005f6695caa9672affbd2fdd2720c9d29e5aaa","https://github.com/Tiomehsh/rpynx-switch2/commit/79cdae4ce6f951abc83a34f722d8b995dc30cc9d"]
cover: "images/covers/news/rpynx-switch2.svg"
coverAlt: "rpynx-switch2 — Visual novel a 1080p"
---

Tiomehsh ha pubblicato i sorgenti di rpynx-switch2, un port di rpynx per leggere visual novel create con Ren’Py. Il menu in cinese semplificato consente di scegliere il gioco e tornare alla libreria al termine della sessione.

## Visual novel a 1080p

La documentazione aggiornata il 27 dicembre indica Ren’Py 8.5.3 e Python 3.12.8. Il programma richiede una modalità a 120 Hz con frequenza variabile. Questo dato descrive il segnale richiesto al display e non garantisce 120 fotogrammi al secondo in ogni gioco.

## Requisiti e limiti

Il progetto deriva da rpynx di nixentric ed è distinto da rpynx2. Servono un ambiente homebrew e una copia legittima senza DRM della visual novel. Il firmware minimo non è indicato.

Il progetto descrive un menu a 1080p e il supporto alla tastiera di sistema. Non risultano prove indipendenti sulla compatibilità dei singoli titoli.

[Documentazione](https://github.com/Tiomehsh/rpynx-switch2) · [Aggiornamento del progetto](https://github.com/Tiomehsh/rpynx-switch2/commit/2ef66febb00f4861c4e1a979bbd81b2953c9ca33)

## Aggiornamento del 27 dicembre 2026

La release v1.0.0, pubblicata il 27 dicembre, offre un archivio ZIP per la microSD, il launcher e il runtime NRO separati e un file di checksum SHA-256. La documentazione richiede la modalità homebrew a memoria completa; la modalità applet non dispone di memoria sufficiente.

[Release v1.0.0](https://github.com/Tiomehsh/rpynx-switch2/releases/tag/v1.0.0)

## Aggiornamento del 30 dicembre 2026

La release 1.1.0 del 30 dicembre (12:42 UTC) aumenta la cache delle immagini a 1200 MB e la predizione a 48 istruzioni. Il menu rapido L3 permette di cambiare fra 120 Hz VRR e 60 Hz, accedere ai salvataggi e visualizzare FPS, memoria, temperatura e batteria. Arrivano il mouse Joy-Con 2 e USB/Bluetooth e le gesture multitouch. Sono pubblicati ZIP, due NRO e file SHA-256; nessun test indipendente sui singoli giochi. Rimane necessaria la modalità homebrew a memoria piena.

[Release](https://github.com/Tiomehsh/rpynx-switch2/releases/tag/v1.1.0) · [Modifica nei sorgenti](https://github.com/Tiomehsh/rpynx-switch2/commit/20502e707b07787eb56578395bc1bf59e67d1f1b)

## Aggiornamento del 31 dicembre 2026 — Il pulsante A torna ai dialoghi

Il codice 1.1.1 del 31 dicembre esclude l'HUD persistente dalla selezione automatica dei pulsanti e dà priorità alle schermate modali: il pulsante A non dovrebbe più essere intercettato dall'HUD durante i dialoghi. Il README indica pacchetti 1.1.1, ma la disponibilità degli asset non è stata verificata. Rimane necessaria la modalità homebrew a memoria piena.

[Fonte originale](https://github.com/Tiomehsh/rpynx-switch2/commit/8d5df6db559ca337d0996898af62d905cc1551ce)

## Aggiornamento del 31 dicembre 2026 — Release 1.1.1 confermata

La release pubblica delle 05:23 UTC del 31 dicembre elenca il launcher e il runtime NRO, il pacchetto ZIP per la microSD e SHA256SUMS.txt. Correzione del focus documentata; nessun nuovo test indipendente.

[Release 1](https://github.com/Tiomehsh/rpynx-switch2/releases/tag/v1.1.1)

## Aggiornamento del 2 gennaio 2027 — Nuovi temi e menu più comodi per le visual novel

rpynx-switch2 è un adattamento del motore Ren’Py per leggere visual novel senza DRM ottenute legalmente sulla Switch 2 già abilitata alle app non ufficiali. Il 2 gennaio alle 17:16 italiane il progetto ha aggiunto sei temi, caratteri nativi, una pagina di dettaglio e un nuovo menu rapido. Un secondo intervento mira a velocizzare l'apertura della cronologia dei dialoghi e la gestione delle immagini e dei video.

### Approfondimento tecnico

Le modifiche riguardano il launcher C, l'overlay Python e il riutilizzo delle texture GL2 e video nel runtime Ren’Py 8.5.3. Restano necessari l'avvio homebrew con memoria piena e titoli compatibili. Non sono disponibili misure indipendenti né prove hardware di queste revisioni; la release precedente 1.1.1 non include automaticamente le novità del 2 gennaio. Nessun firmware numerico specifico verificato.

[Fonte originale 1](https://github.com/Tiomehsh/rpynx-switch2/commit/e9005f6695caa9672affbd2fdd2720c9d29e5aaa) · [Fonte originale 2](https://github.com/Tiomehsh/rpynx-switch2/commit/79cdae4ce6f951abc83a34f722d8b995dc30cc9d)
