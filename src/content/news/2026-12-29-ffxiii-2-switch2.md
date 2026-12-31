---
slug: "ffxiii-2-switch2"
title: "Final Fantasy XIII-2 su Switch 2, disponibile il kit per compilare la versione 1.0"
description: "La prima versione di FF XIII-2 recomp combina il progetto FNXF XIII-2 di recomp-nx con il codice di Gungnir per Switch 2. La distribuzione contiene solo sorgenti e strumenti di compilazione."
date: "2026-12-29"
category: porting
projects: ["ffxiii-2-switch2"]
sources: ["https://github.com/wesleyxdz/ffxiii-2-switch2","https://github.com/wesleyxdz/ffxiii-2-switch2/releases/tag/v1.0","https://github.com/wesleyxdz/ffxiii-2-switch2/blob/main/.github/README.md","https://github.com/wesleyxdz/ffxiii-2-switch2/commit/72c27331dcdbce8520a2519874679213555957e9"]
cover: "images/covers/news/ffxiii-2-switch2.svg"
coverAlt: "Final Fantasy XIII-2 — I primi test su una console"
---

La prima versione di FF XIII-2 recomp combina il progetto FNXF XIII-2 di recomp-nx con il codice di Gungnir per Switch 2. La distribuzione contiene solo sorgenti e strumenti di compilazione.

## I primi test su una console

Il progetto ricompila per ARM64 il codice della versione Xbox 360. La guida dedicata a Switch 2 è separata dal documento principale del repository, che conserva le istruzioni per la console precedente.

## Requisiti e limiti

Il progetto richiede kaiHEN e una copia Xbox 360 con Media ID 02E81F15 e Title Update 6. Manca un eseguibile NRO già pronto.

Un solo tester ha provato la parte iniziale su una console. L’autore avverte di possibili crash, scatti e disallineamenti dell’immagine durante i filmati.

[Documentazione](https://github.com/wesleyxdz/ffxiii-2-switch2) · [Versione 1.0](https://github.com/wesleyxdz/ffxiii-2-switch2/releases/tag/v1.0)

## Aggiornamento del 29 dicembre 2026 — Il primo boss e i limiti della prova

Il tester riferisce di aver superato il primo boss e di aver salvato la partita. Il contatore interno ha mostrato 60 fps nella sequenza iniziale in TV. I filmati possono comunque procedere a scatti.

La prova riguarda una console con firmware 23.0.1 e il fork di kaiHEN 20261208.1 di SeanHeuc. Il resto della campagna e i contenuti aggiuntivi rimangono da verificare.

[Fonte 1](https://github.com/wesleyxdz/ffxiii-2-switch2/blob/main/.github/README.md)

## Aggiornamento del 31 dicembre 2026 — Versione 1.1 nei sorgenti: più veloce nelle rovine di Bresha

Il commit del 30 dicembre, documentato come versione 1.1 il 31 dicembre, introduce l'ottimizzazione guidata dal profilo di esecuzione (PGO). L'autore riferisce circa 48–58 FPS nelle rovine di Bresha, contro 38–42 nella 1.0, e circa 60 FPS all'inizio su TV. Sono risultati di una sola console con firmware 23.0.1, Civ-Autoloader 1.5 e kaiHEN 20261208.1 di SeanHeuc. Salvataggio e caricamento funzionano nella prova, ma DLC, zone successive e campagna completa restano da verificare. Non risulta accertato un nuovo pacchetto della 1.1: il gioco va compilato dalla propria copia.

[Fonte 1](https://github.com/wesleyxdz/ffxiii-2-switch2/commit/72c27331dcdbce8520a2519874679213555957e9)
