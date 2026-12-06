---
slug: "chromium-nx-switch2-browser"
title: "Chromium NX porta il browser completo su Switch 2"
description: "La release 0.2.0 esegue Chromium ARM64 tramite Linux come libreria, con mouse Joy-Con 2 e video hardware."
date: "2026-12-06"
category: homebrew
featured: true
projects: ["chromium-nx"]
sources: ["https://github.com/shodowlo/chromium-nx/releases/tag/v0.2.0","https://github.com/shodowlo/chromium-nx"]
cover: "images/covers/news/chromium-nx-switch2-browser.svg"
coverAlt: "Chromium NX — Browser su Switch 2"
---

Un browser desktop sulla console, senza avviare una distribuzione Linux completa: è l'obiettivo di Chromium NX, progetto di shodowlo. La versione 0.2.0, pubblicata il 19 novembre, introduce il supporto a Switch 2.

## Linux dentro un homebrew

Il progetto usa LKL, una versione del kernel Linux utilizzabile come libreria. Chromium per Debian ARM64 gira direttamente sulla CPU della console; un livello di compatibilità gestisce le chiamate di sistema e collega grafica, audio e rete a Horizon. Su Switch 2 la grafica passa attraverso Zink e OunceVK. Non si tratta di un nuovo exploit né di un sistema operativo sostitutivo.

## Cosa offre

Schede, cronologia persistente, HTTPS, download, audio e decodifica video H.264 hardware sono tra le funzioni dichiarate. Il Joy-Con 2 può funzionare da mouse; è prevista anche una tastiera USB. L'immagine del browser occupa circa 411 MB.

## Compatibilità e limiti

L'autore dichiara test su hardware reale con firmware **23.0.1 e kaiHEN 20261117.1**. Su Switch 2 JavaScript funziona senza compilazione JIT, una limitazione che può pesare sui siti complessi. Non sono confermati altri firmware, né prestazioni equivalenti a un PC. Il progetto è sperimentale: meglio evitare account sensibili e dati riservati.

La release contiene programmi distinti per Switch e Switch 2; quello per Switch 2 richiede kaiHEN già funzionante.
