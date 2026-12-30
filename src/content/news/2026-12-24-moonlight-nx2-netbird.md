---
slug: "moonlight-nx2-netbird"
title: "Moonlight NX2 con NetBird: disponibile la prima release del fork"
description: "La versione 1.2.3-netbird integra la VPN nel client di streaming, con miglioramenti della connessione e NRO pubblicato."
date: "2026-12-24"
category: homebrew
projects: ["moonlight-nx2-netbird"]
sources: ["https://github.com/MentallyOverwhelmed/moonlight-nx2-netbird","https://github.com/MentallyOverwhelmed/moonlight-nx2-netbird/commit/3e6e7e2d7774a1fb8363ac2bcb9105c80a33adaa","https://github.com/MentallyOverwhelmed/moonlight-nx2-netbird/releases/tag/v1.2.3-netbird","https://github.com/MentallyOverwhelmed/moonlight-nx2-netbird/commit/f576d24162873c1435adcebaac4f10b2174fb355"]
cover: "images/covers/news/moonlight-nx2-netbird.svg"
coverAlt: "Moonlight NX2 — Lo streaming passa da NetBird"
---

Il fork di MentallyOverwhelmed integra il collegamento alla rete privata NetBird nel client di streaming per Switch 2. Il PC continua a eseguire il gioco e la console riceve il video e rimanda i comandi.

## Lo streaming passa da NetBird

In casa il programma conserva la ricerca dei PC sulla rete locale. Per il collegamento remoto propone l’accesso tramite codice QR e la scelta delle rotte. Se i due dispositivi non riescono a comunicare direttamente, la connessione può passare da un server intermedio con un possibile aumento della latenza.

## Che cosa serve

Servono un computer con Sunshine e una console in grado di eseguire homebrew. Per la modalità remota il progetto usa NetBird.

Il fork è separato dal Moonlight NX2 originale. Le prestazioni su una rete domestica non permettono di prevedere il ritardo durante una sessione da fuori casa. Mancano misure indipendenti su console.

[Documentazione del progetto](https://github.com/MentallyOverwhelmed/moonlight-nx2-netbird)

[Seconda fonte](https://github.com/MentallyOverwhelmed/moonlight-nx2-netbird/commit/3e6e7e2d7774a1fb8363ac2bcb9105c80a33adaa)

## Aggiornamento del 30 dicembre 2026 — Prima release del fork

Il 29 dicembre alle 22:25 UTC è stata pubblicata la prima release **1.2.3-netbird**, basata su Moonlight NX2 1.2.3 di Azkali. La pagina elenca il file NRO e un checksum SHA-256. Il client NetBird integrato gestisce connessioni dirette e relay, mostra lo stato dei peer e permette di scegliere le rotte. Il codice riduce le allocazioni per pacchetto e modifica la gestione dei tentativi di connessione; introduce inoltre la chiusura della sessione Sunshine e della VPN all’uscita.

Il progetto dichiara decodifica hardware AV1/H.264 e supporto fino a 4K e 120 Hz, non una misurazione di prestazioni effettive su Internet. Richiede kaiHEN, PC con Sunshine e una rete configurata; il firmware numerico non è indicato. Non è un sistema per eseguire giochi PC localmente sulla console.

[Fonte 1](https://github.com/MentallyOverwhelmed/moonlight-nx2-netbird/releases/tag/v1.2.3-netbird) · [Fonte 2](https://github.com/MentallyOverwhelmed/moonlight-nx2-netbird/commit/f576d24162873c1435adcebaac4f10b2174fb355)
