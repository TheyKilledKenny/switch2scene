---
slug: "switch2connect-plus"
title: "Switch 2 Pro Controller su Windows 11, Connect Plus prova a raddoppiare la frequenza dei comandi"
description: "Switch 2 Connect Plus 1.8.15 è una variante indipendente di Switch2Connect 4.2 per usare il Pro Controller su PC. La modalità Bluetooth veloce richiede a Windows 11 di ricevere i dati del pad ogni 7,5 millisecondi."
date: "2026-12-27"
category: pc-accessori
projects: ["switch2connect-plus"]
sources: ["https://github.com/Farslasher/Switch2ConnectPlus","https://github.com/Farslasher/Switch2ConnectPlus/releases/tag/v1.8.15-plus","https://github.com/GainzGoblin69/Switch2Connect-Slim/commit/7a4c316cba67fde874977ab2d39075e044df297e","https://github.com/GainzGoblin69/Switch2Connect-Slim/commit/efa4a42522fc9f9f5857a071abbabc0e622e3482"]
cover: "images/covers/news/switch2connect-plus.svg"
coverAlt: "Switch 2 Connect Plus — Bluetooth su Windows 11"
---

Switch 2 Connect Plus 1.8.15 è una variante indipendente di Switch2Connect 4.2 per usare il Pro Controller su PC. La modalità Bluetooth veloce richiede a Windows 11 di ricevere i dati del pad ogni 7,5 millisecondi.

## Bluetooth su Windows 11

L’obiettivo è passare da circa 67 a 133 letture al secondo. L’app misura il risultato e torna alla modalità normale se non rileva miglioramenti. Il dato riguarda le comunicazioni del pad e non misura il ritardo complessivo fra la pressione e la risposta sullo schermo.

## Requisiti e limiti

La versione del 27 dicembre include anche un turbo regolabile, disattivato in partenza. I test principali sono stati eseguiti con un Pro Controller su Surface Laptop 7 con Windows 11 per ARM.

Il pacchetto del fork non è firmato. Lo sviluppatore segnala poche prove su altri computer e con i Joy-Con 2.

[Documentazione](https://github.com/Farslasher/Switch2ConnectPlus) · [Versione 1.8.15-plus](https://github.com/Farslasher/Switch2ConnectPlus/releases/tag/v1.8.15-plus)

## Aggiornamento del 28 dicembre 2026 — Che cosa cambia nella variante Slim

Switch2Connect Slim è un fork distinto da Plus. Nei sorgenti della 1.19 è possibile scegliere la modalità di RomM TV anche mentre il programma è aperto.

La revisione 1.17 ha modificato la gestione dei tempi del Joy-Con quando arrivano pacchetti ripetuti o in ritardo. Questi cambiamenti non riguardano il pacchetto Plus presentato sopra.

[Fonte 1](https://github.com/GainzGoblin69/Switch2Connect-Slim/commit/7a4c316cba67fde874977ab2d39075e044df297e) · [Fonte 2](https://github.com/GainzGoblin69/Switch2Connect-Slim/commit/efa4a42522fc9f9f5857a071abbabc0e622e3482)
