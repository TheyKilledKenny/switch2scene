---
slug: "dkb-recomp"
title: "DKB Recomp 0.7.0: Bananza su PC con nuove opzioni grafiche"
description: "La ricompilazione nativa aggiunge occlusione ambientale, XeSS, Reflex e frame generation su Linux."
date: "2026-12-12"
category: porting
featured: false
projects: ["dkb-recomp"]
sources: ["https://github.com/Lucas-blip-png/dkb-pc-recomp","https://github.com/Lucas-blip-png/dkb-pc-recomp/releases/tag/v0.7.0","https://github.com/Lucas-blip-png/dkb-pc-recomp/releases/tag/v0.7.1","https://github.com/Lucas-blip-png/dkb-pc-recomp/releases/tag/v0.7.3","https://github.com/Lucas-blip-png/dkb-pc-recomp/pull/848","https://github.com/Lucas-blip-png/dkb-pc-recomp/pull/849"]
cover: "images/covers/news/dkb-recomp.svg"
coverAlt: "DKB Recomp — Donkey Kong Bananza su PC"
---

La release del 12 dicembre amplia le opzioni grafiche della ricompilazione di Donkey Kong Bananza. Arrivano ombre di contatto, FXAA, XeSS su Windows, Reflex e controllo della distanza degli oggetti. Su Linux sono disponibili DLSS con driver NVIDIA proprietario e frame generation FSR4, provata dagli sviluppatori su RX 7900 XTX. Il RomFS può essere letto direttamente dal dump NUP, evitando una copia aggiuntiva. Non è un emulatore né un nuovo jailbreak; restano crash e difetti grafici.

## Requisiti

Dump personale 1.0.0 o 3.2.0, PC compatibile Vulkan; Windows o Linux, macOS sperimentale.

## Limiti

Progetto sperimentale, crash ancora aperti e problemi grafici AMD. Nessun test indipendente. Usare esclusivamente copie proprie; nessun gioco incluso.

## Fonti

- [Repository e sorgenti](https://github.com/Lucas-blip-png/dkb-pc-recomp)
- [Release originale](https://github.com/Lucas-blip-png/dkb-pc-recomp/releases/tag/v0.7.0)

## Aggiornamento del 18 dicembre 2026

La versione 0.7.1 introduce HUD dinamico e correzioni per schermi ultrawide. Non costituisce una nuova verifica indipendente della compatibilità.

[Fonte originale](https://github.com/Lucas-blip-png/dkb-pc-recomp/releases/tag/v0.7.1).

## Aggiornamento del 29 dicembre 2026 — Recuperata la release 0.7.3, arrivano due novità nei sorgenti

La [0.7.3](https://github.com/Lucas-blip-png/dkb-pc-recomp/releases/tag/v0.7.3), pubblicata il 23 dicembre, introduce aggiornamenti che ricompilano solo le parti modificate. Sul Ryzen 7 5700X del test dichiarato, un aggiornamento con un file runtime modificato ha richiesto 58 secondi, contro i 682 secondi della compilazione integrale precedente. Il passaggio alla 0.7.3 richiede comunque una prima compilazione completa; la cache occupa circa 1,2 GB. Il launcher chiede conferma per gli aggiornamenti, offre impostazioni prima dell'avvio e integra obiettivi tramite RecompLauncher. Arrivano inoltre traduzioni, Reflex 2 Frame Warp e Linux AArch64.

Il 29 dicembre sono state integrate due modifiche successive. La [PR 848](https://github.com/Lucas-blip-png/dkb-pc-recomp/pull/848) aggiunge la visione stereoscopica 3D, disattivata per impostazione iniziale: gli sviluppatori riferiscono di aver verificato le due viste affiancate, non un display 3D. La [PR 849](https://github.com/Lucas-blip-png/dkb-pc-recomp/pull/849) permette alle mod di includere propri moduli di codice. La funzione è opzionale perché esegue codice di terzi sul PC; gli autori riferiscono un test con un proprio modulo sul gioco 3.2.0, non con mod pubblicate. Le due integrazioni non sono una nuova release. Non abbiamo effettuato test indipendenti.
