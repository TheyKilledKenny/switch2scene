---
slug: "mtf-recomp"
title: "Mario Tennis Fever su Linux, MTF Recomp 0.4.0 avvia anche il gioco base"
description: "La 0.4.0 avvia anche il gioco base senza aggiornamento 327680. Lo sviluppatore riporta 60 FPS nelle partite libere."
date: "2026-12-19"
category: porting
projects: ["mtf-recomp"]
sources: ["https://github.com/AngeloAscheri/mario-tennis-fever-recomp","https://github.com/AngeloAscheri/mario-tennis-fever-recomp/releases/tag/v0.3.0","https://github.com/AngeloAscheri/mario-tennis-fever-recomp/releases/tag/v0.4.0","https://github.com/AngeloAscheri/mario-tennis-fever-recomp/releases/tag/v0.4.5"]
cover: "images/covers/news/mtf-recomp.svg"
coverAlt: "MTF Recomp — Shader e FSR 3 su Linux"
---

Il primo scambio in un campo nuovo è un pessimo momento per ritrovarsi con pezzi di scena mancanti. Con la **0.3.0 del 18 dicembre**, MTF Recomp torna a preparare gli shader durante la configurazione iniziale. Il traduttore ora richiede meno memoria e il gioco può riutilizzare i dati già pronti quando si entra in campo.

## Come è andata la partita di prova

Su Fedora 45 con una Radeon RX 6700 XT e l’aggiornamento 327680, lo sviluppatore riporta **130 secondi per la prima preparazione** e una media di **60 fps in una partita libera**. In quella partita non sono mancati shader. In altre scene restano errori grafici e circa 280 programmi creati dal gioco durante l’esecuzione sfuggono alla preparazione iniziale.

## Le novità che arrivano da Mario Kart

Dal progetto mkw-recomp arrivano FSR 3 con generazione dei fotogrammi su Linux e quattro nuove lingue per i menu. Chi vuole provare la schermata iniziale a riquadri può attivarla nelle impostazioni. Quella classica resta la scelta predefinita.

L’AppImage è per Linux x86-64 e richiede una GPU Vulkan 1.3. Il gioco va fornito da una propria copia. La release non include pacchetti Windows o ARM.

## Aggiornamento del 19 dicembre 2026

Con la **0.4.0** chi ha la copia base di Mario Tennis Fever può arrivare in campo anche senza l’aggiornamento 327680. Il team ha corretto il blocco all’avvio e riferisce partite libere a 60 FPS con gli shader del gioco base. Il risultato riguarda questa modalità e non garantisce le stesse prestazioni in ogni scena.

Il filmato iniziale ora conserva entrambi i canali audio. Per chi aveva già configurato la versione precedente cambiano anche i nomi dell’eseguibile e del file delle preferenze, ora `mtf` e `mtf.ini`.

[Note della versione 0.4.0](https://github.com/AngeloAscheri/mario-tennis-fever-recomp/releases/tag/v0.4.0).

## Aggiornamento del 29 dicembre 2026 — I pulsanti seguono il controller, migliorano gli effetti

La 0.4.5, pubblicata il 27 dicembre, adatta le icone ai controller Xbox, PlayStation, Nintendo e alla tastiera, rispettando le associazioni dei tasti. Corregge anche l'effetto delle palle di fuoco della racchetta. La 0.4.4 aveva reso effettiva l'impostazione della risoluzione interna e ridotto il costo delle ombre.

Nei test dello sviluppatore su Fedora 45 con Radeon RX 6700 XT, le partite libere con il gioco base e l'aggiornamento 327680 si mantengono intorno a 59–60 FPS, con un calo a 49,6 in condizioni di carico concorrente. Le prove delle icone usano controller simulati; la campagna non è stata completata e Steam Deck non è stato misurato. È disponibile un AppImage Linux x86-64; nessun pacchetto Windows o ARM. Serve una copia personale del gioco.

[Fonte originale](https://github.com/AngeloAscheri/mario-tennis-fever-recomp/releases/tag/v0.4.5).
