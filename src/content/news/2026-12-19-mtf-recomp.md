---
slug: "mtf-recomp"
title: "Mario Tennis Fever su Linux, MTF Recomp 0.3.0 prepara gli shader prima del match"
description: "FSR 3 e una nuova schermata iniziale per la ricompilazione su PC. L’autore riporta 60 fps in una partita libera, con difetti grafici ancora aperti."
date: "2026-12-19"
category: porting
projects: ["mtf-recomp"]
sources: ["https://github.com/AngeloAscheri/mario-tennis-fever-recomp","https://github.com/AngeloAscheri/mario-tennis-fever-recomp/releases/tag/v0.3.0"]
cover: "images/covers/news/mtf-recomp.svg"
coverAlt: "MTF Recomp — Shader e FSR 3 su Linux"
---

Il primo scambio in un campo nuovo è un pessimo momento per ritrovarsi con pezzi di scena mancanti. Con la **0.3.0 del 18 dicembre**, MTF Recomp torna a preparare gli shader durante la configurazione iniziale. Il traduttore ora richiede meno memoria e il gioco può riutilizzare i dati già pronti quando si entra in campo.

## Come è andata la partita di prova

Su Fedora 45 con una Radeon RX 6700 XT e l’aggiornamento 327680, lo sviluppatore riporta **130 secondi per la prima preparazione** e una media di **60 fps in una partita libera**. In quella partita non sono mancati shader. In altre scene restano errori grafici e circa 280 programmi creati dal gioco durante l’esecuzione sfuggono alla preparazione iniziale.

## Le novità che arrivano da Mario Kart

Dal progetto mkw-recomp arrivano FSR 3 con generazione dei fotogrammi su Linux e quattro nuove lingue per i menu. Chi vuole provare la schermata iniziale a riquadri può attivarla nelle impostazioni. Quella classica resta la scelta predefinita.

L’AppImage è per Linux x86-64 e richiede una GPU Vulkan 1.3. Il gioco va fornito da una propria copia. La release non include pacchetti Windows o ARM.
