---
slug: "iz2s-dualboot-kaihen"
title: "IZ2S 0.5.0: due ambienti homebrew sulla stessa Switch 2"
description: "DualBoot con kaiHEN, menu più rapido e supporto ai titoli Switch 1 compatibili."
date: "2026-12-04"
category: homebrew
featured: false
projects: ["iz2s","kaihen","nx2-brerun"]
sources: ["https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.5.0","https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.6.0","https://github.com/byizmysh/iz2s-cheese/releases/tag/v0.9.6","https://github.com/byizmysh/iz2s-cheese/commit/5573d82802c6582b6c87c4a83a7c36b83db3b9c2","https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.7.0","https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.7.1"]
cover: "images/covers/news/iz2s-dualboot-kaihen.svg"
coverAlt: "IZ2S e kaiHEN — Due ambienti homebrew"
---

Il 2 dicembre byizmysh ha pubblicato IZ2S Platform 0.5.0, con una novità importante: la possibilità di scegliere fra IZ2S e kaiHEN nello stesso ambiente homebrew.

## Due menu, non due sistemi operativi

Le modalità disponibili sono IZ2S, kaiHEN oppure entrambe. Il pannello PC gestisce la scelta e mantiene separate le cartelle delle applicazioni. La combinazione verificata dall’autore è kaiHEN 20261201.1 con protocollo HEN 14. Il menu può essere aperto anche attraverso titoli Switch 1 compatibili eseguiti su Switch 2.

La release include NX2 BreRun 0.9.0, già disponibile separatamente, e ottimizza la preparazione del caricamento e il rendering del menu. Il beneficio dipende dalla configurazione: non sono disponibili misure indipendenti.

Il termine DualBoot indica qui la scelta fra due ambienti homebrew, non l’avvio di due sistemi operativi o un nuovo exploit. Rimangono necessari un ambiente compatibile e il percorso di attivazione esistente; il firmware di riferimento della scena è 23.0.1, senza conferma di compatibilità con 23.5.0. La release contiene un archivio Linux e checksum; kaiHEN è distribuito separatamente. Le modifiche restano sperimentali e comportano rischi per dati e console.

## Aggiornamento del 14 dicembre 2026 — IZ2S 0.6.0 e Cheese 0.9.6

La release del 13 dicembre cambia architettura: IZ2S gira sopra kaiHEN 20261208.1, nella variante SeanHeuc, su firmware 23.0.1. La libreria offre tre layout, ricerca e preferiti; Float affianca Split con una finestra mobile per applicazioni compatibili. Il companion Linux supporta x86_64 e ARM64. L'autore richiede una migrazione pulita dalle versioni precedenti, con backup della SD. Non è un nuovo jailbreak.

Cheese 0.9.6, incluso nel pacchetto, aggiunge una coda fino a 16 operazioni, riparazione delle risorse ZIP, cache dei cataloghi e verifica SHA-256. I pacchetti sono disponibili anche separatamente. Nessun test indipendente.

## Aggiornamento del 18 dicembre 2026

Il codice corregge crash IZA durante l'ordinamento dei membri ZIP e delle risorse, sostituendo il confronto dei nomi con una routine che non richiama import SDK. Release binaria non verificata.

[Fonte](https://github.com/byizmysh/iz2s-cheese/commit/5573d82802c6582b6c87c4a83a7c36b83db3b9c2).

## Aggiornamento del 29 dicembre 2026 — IZ2S 0.7.0

La release del 28 dicembre porta il trasferimento USB MTP direttamente nel launcher, senza dover usare il pannello PC per ogni operazione. La sezione Tools riunisce gestione dei file, galleria, backup e ripristino dei salvataggi per profilo, analisi dello spazio, rete e manutenzione.

La condivisione via browser è temporanea e pensata per reti fidate; SMB e WebDAV consentono di scaricare file da cartelle remote sulla microSD. Il pacchetto console include kaiHEN 20261219.1 (fork SeanHeuc), NX2 BreRun 1.3 e IZ2S Cheese 1.0. Sono presenti anche archivi Linux Full e Lite e checksum.

Resta il percorso di attivazione esistente, con firmware di riferimento 23.0.1; la 0.7.0 non dimostra un bypass dei firmware successivi. Non sovrapporre indiscriminatamente versioni diverse e conservare un backup. Le funzionalità sono descritte dallo sviluppatore, non testate indipendentemente.

[Release IZ2S Platform 0.7.0](https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.7.0)

## Aggiornamento del 30 dicembre 2026 — IZ2S 0.7.1 e kaiHEN ufficiale

La documentazione del tag 0.7.1 conferma l'adattamento del loader a kaiHEN 1.0.0 ufficiale. Il pannello e il launcher mantengono il numero 0.7.0; la nuova numerazione riguarda il pacchetto e il loader. DualBoot resta la scelta predefinita per una scheda nuova. I requisiti documentati sono Switch 2 con firmware 23.0.1 e cartuccia Switch 1 di Civilization VII 1.0.0. Non è un nuovo exploit; gli asset della release e i test indipendenti non sono stati verificati.

[Fonte originale](https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.7.1)
