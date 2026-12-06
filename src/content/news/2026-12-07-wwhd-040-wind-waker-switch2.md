---
slug: "wwhd-040-wind-waker-switch2"
title: "Wind Waker HD su Switch 2: WWHD 0.4.0 migliora fluidità e controlli"
description: "Il fork del port nativo migliora la modalità a 120 Hz in dock, corregge crash e adatta i comandi alla console."
date: "2026-12-07"
category: porting
featured: false
projects: []
sources: ["https://github.com/Nazh-AU/WWHD","https://github.com/Nazh-AU/WWHD/blob/main/CHANGELOG-WWHD.md","https://github.com/PalindromicBreadLoaf/OunceWakerHD"]
cover: "images/covers/news/wwhd-040-wind-waker-switch2.svg"
coverAlt: "WWHD 0.4.0 — Fluidità e controlli"
---

WWHD 0.4.0, documentato nel changelog del 6 dicembre, aggiorna il port di The Legend of Zelda: The Wind Waker HD per Switch 2. È un fork di OunceWakerHD, a sua volta derivato da SwitchWakerHD e ZeldaWWHDRecomp: non è un emulatore Wii U.

## Più fluidità in dock

Con l'opzione 120 fps, il port può ora scendere a 90 invece di 60 fps nelle scene pesanti. L'autore riporta circa 99 fps durante una panoramica sul mare, contro 61–75 nelle prove precedenti a parità di carico e risoluzione. Sono misure sulla sua console, non benchmark indipendenti. Su televisori senza VRR la cadenza può risultare irregolare; il port non dispone del VRR in dock. La modalità a 240 fps è stata rimossa.

## Menu, controller e stabilità

La gestione delle texture è stata rivista per evitare il crash dopo una lunga permanenza nel menu degli oggetti. Una pressione breve di Minus apre la mappa, ZL e ZR cambiano scheda e la disconnessione del controller mette in pausa il gioco. Arrivano inoltre opzioni per la distanza della telecamera e correzioni delle ombre in alcuni interni.

## Requisiti e limiti

Il README richiede una Switch 2 compatibile con kaiHEN, una copia propria del gioco USA o europea e un PC Windows 10/11 per preparare il port. Non indica un firmware minimo numerico. La versione è documentata nel changelog, ma non abbiamo confermato un tag binario autonomo. L'autore dichiara di aver provato personalmente le modifiche e avverte che potrebbero restare bug. Non è un nuovo exploit né un'estensione della compatibilità firmware.
