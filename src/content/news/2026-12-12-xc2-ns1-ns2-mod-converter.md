---
slug: "xc2-ns1-ns2-mod-converter"
title: "Xenoblade Chronicles 2: un convertitore sperimentale per le mod"
description: "Prototipo offline per adattare mod estetiche Switch 1 alla versione 3.0.1 in ambiente Recomp."
date: "2026-12-12"
category: modding
featured: false
projects: ["xc2-ns1-ns2-mod-converter"]
sources: ["https://github.com/hwakeyeTW/XC2-NS1-to-NS2-Mod-Converter"]
cover: "images/covers/news/xc2-ns1-ns2-mod-converter.svg"
coverAlt: "XC2 Mod Converter — Conversione sperimentale"
---

Il progetto di hwakeyeTW, attualmente alla base di sviluppo 0.1.0-alpha.1, punta a convertire mod estetiche di Xenoblade Chronicles 2 da Switch 1 alla Switch 2 Edition 3.0.1 in ambiente Recomp. Non è una release stabile né una prova di compatibilità con la console fisica.

## Come funziona

Il tool offline analizza coppie WIMDO/WISMT, verifica il Build ID e confronta gli shader con le risorse originali. Accetta ZIP, cartelle e 7z con libarchive locale. Ricostruisce i dati compatibili e rifiuta i casi ambigui invece di tentare conversioni alla cieca. Sono disponibili una CLI e una GUI Tkinter prototipale.

## Limiti

Servono i propri dati di gioco. Non sono supportati tutti i formati, cheat, modifiche ExeFS o rimappature complesse degli shader. Una validazione statica positiva non equivale a un test in gioco; il supporto su Switch 2 fisica non è dimostrato. Il firmware non è indicato.

## Fonti

- [Repository e sorgenti](https://github.com/hwakeyeTW/XC2-NS1-to-NS2-Mod-Converter)
