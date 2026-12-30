---
slug: "civsetupwizard-esp32"
title: "CivSetupWizard riunisce su Windows i controlli per Civ-Autoloader"
description: "La versione 0.2.2 presenta in un’unica interfaccia le fasi di configurazione di un ambiente già esistente per Switch 2."
date: "2026-12-21"
category: homebrew
projects: ["civsetupwizard-esp32"]
sources: ["https://github.com/kazumogux/civsetupwizard-esp32/releases/tag/v0.2.2","https://re-doing.com/civsetupwizard-esp32-kaihen-exfat/","https://github.com/kazumogux/civsetupwizard-esp32","https://github.com/kazumogux/civsetupwizard-esp32/releases/tag/v0.2.3","https://re-doing.com/en/civsetupwizard-esp32-kaihen-exfat-us/","https://github.com/kazumogux/civsetupwizard-esp32/releases/tag/v1.1.0","https://github.com/kazumogux/civsetupwizard-esp32/commit/45f9fcfa236aa1a71ab669f62b10984b09a09502","https://github.com/kazumogux/civsetupwizard-esp32/releases/tag/v1.1.1","https://github.com/kazumogux/civsetupwizard-esp32/commit/4b486ae45ea03ab89977d9651369b364d8a684df"]
cover: "images/covers/news/civsetupwizard-esp32.svg"
coverAlt: "CivSetupWizard — Interfaccia per Windows"
---

La versione 0.2.2 presenta in un’unica interfaccia le fasi di configurazione di un ambiente già esistente per Switch 2.

Il progetto di kazumogux organizza il lavoro di SeanHeuc in una procedura guidata per Windows. Le schermate distinguono le operazioni che riguardano la scheda esterna da quelle relative alla microSD e alla console. La guida dell’autore, aggiornata il 21 dicembre, descrive anche la gestione di exFAT.

La novità riguarda l’interfaccia. Il programma mantiene i vincoli di compatibilità del progetto di partenza.

## Requisiti e limiti

Progetto Windows per ESP32-S3. L’autore documenta il firmware 23.0.1. L’automazione lascia invariati i rischi per la console e i dati. Non ci sono prove di supporto per i firmware 23.5.0 o 23.6.0.

[Fonte originale](https://github.com/kazumogux/civsetupwizard-esp32/releases/tag/v0.2.2) · [Fonte 2](https://re-doing.com/civsetupwizard-esp32-kaihen-exfat/) · [Fonte 3](https://github.com/kazumogux/civsetupwizard-esp32)

## Aggiornamento del 24 dicembre 2026 — La 0.2.3 rende più visibile la conferma relativa a exFAT

La versione del 22 dicembre aggiorna i componenti inclusi e mette in evidenza la richiesta di conferma sul supporto exFAT. La guida aggiornata il 23 dicembre distingue il pacchetto leggero per chi ha già il runtime desktop .NET 8 da quello che lo include. Il firmware documentato resta il 23.0.1.

[Fonte 1](https://github.com/kazumogux/civsetupwizard-esp32/releases/tag/v0.2.3) · [Fonte 2](https://re-doing.com/en/civsetupwizard-esp32-kaihen-exfat-us/)

## Aggiornamento del 30 dicembre 2026 — La 1.1.0 permette di scegliere le versioni

La release Windows del 30 dicembre permette di selezionare le versioni di Civ-Autoloader e kaiHEN disponibili su GitHub e sposta il rilevamento della scheda SD in background per evitare blocchi dell’interfaccia. L’autore riporta due avvii riusciti su tre con Civ-Autoloader 1.7.7 beta e kaiHEN 1.0.0: un test circoscritto, non una garanzia di affidabilità. Un commit successivo aggiunge nei sorgenti il profilo per 1.7.8 beta; non è una nuova release. Sono elencati due ZIP Windows x64, uno con runtime incluso e uno che richiede .NET 8 Desktop Runtime. Il firmware di riferimento documentato resta 23.0.1: nessuna prova di supporto ai firmware successivi alla correzione della vulnerabilità.

[Release originale](https://github.com/kazumogux/civsetupwizard-esp32/releases/tag/v1.1.0) · [Modifica nei sorgenti](https://github.com/kazumogux/civsetupwizard-esp32/commit/45f9fcfa236aa1a71ab669f62b10984b09a09502)

## Aggiornamento del 30 dicembre 2026

La release 1.1.1 del 30 dicembre alle 09:31 UTC propone automaticamente la combinazione più recente di Civ-Autoloader e kaiHEN a ogni apertura. La scelta manuale vale per la sessione e l'interfaccia mostra le versioni installate in precedenza. Due pacchetti Windows, uno con runtime incluso, sono elencati nella release. Il firmware documentato resta 23.0.1; nessun nuovo exploit o supporto per firmware successivi.

[Release](https://github.com/kazumogux/civsetupwizard-esp32/releases/tag/v1.1.1) · [Modifica nei sorgenti](https://github.com/kazumogux/civsetupwizard-esp32/commit/4b486ae45ea03ab89977d9651369b364d8a684df)
