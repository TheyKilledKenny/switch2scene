---
slug: "nora2-semi-untethered"
title: "Nora 2 Demo: pubblicato il port semi-untethered di kaiHEN"
description: "Pubblicato su GitHub un port semi-untethered per Nora 2 Demo, basato sulla catena già usata da Seedsow. I test su console precedono la pubblicazione."
date: "2026-12-30"
category: jailbreak
projects: ["nora2-semi-untethered"]
sources: ["https://github.com/gqqcsu/nora2-semi-untethered","https://github.com/gqqcsu/nora2-semi-untethered/releases/tag/v1.3.8","https://github.com/gqqcsu/nora2-semi-untethered/commit/a2ce0193a5918859338e34949184a7b9572f8a0c","https://github.com/gqqcsu/nora2-semi-untethered/blob/main/docs/TESTING.md","https://github.com/gqqcsu/nora2-semi-untethered/blob/main/docs/INSTALL.md","https://github.com/gqqcsu/nora2-semi-untethered/commit/1599590e14aa988e97ee99d23dee91da5865d52a","https://github.com/gqqcsu/nora2-semi-untethered/releases/tag/v1.4.0"]
cover: "images/covers/news/nora2-semi-untethered.svg"
coverAlt: "Nora 2 Demo — Port semi-untethered"
---

Il 30 dicembre alle 01:31 UTC (02:31 italiane) gqqcsu ha pubblicato su GitHub la versione **1.3.8 di Nora 2 Semi-Untethered**, con un archivio ZIP elencato nella release. Il progetto adatta la catena già usata da Seedsow Lullaby alla demo di Nora 2. I risultati sperimentali descritti nella documentazione risalgono ai giorni precedenti, non alla mattinata della pubblicazione.

## Che cosa cambia

L'obiettivo è ridurre la dipendenza da computer e rete nelle sessioni successive alla prima preparazione. Il progetto si basa sulla stessa famiglia di accesso ai servizi di sistema e avvio di kaiHEN già nota alla scena: non dimostra un nuovo exploit del kernel né una modifica permanente.

## I test e le loro limitazioni

Il 21 dicembre l'autore riferisce di aver completato il percorso dalla sola console con la 1.3.2, arrivando al menu homebrew. Con la 1.3.8, il test assistito del 24 dicembre ha raggiunto lo stato READY al secondo tentativo, in 34,48 secondi complessivi dichiarati. Le ottimizzazioni riducono alcuni scambi con i servizi di sistema. La procedura completa dalla sola console non è stata nuovamente verificata per questa versione.

La combinazione documentata comprende Nora 2 Demo e kaiHEN 20261219.1 del fork SeanHeuc. Il firmware di riferimento della scena è 23.0.1, ma la documentazione non indica esplicitamente il numero del firmware utilizzato nella prova. Non c'è evidenza di compatibilità con 23.5.0 o 23.6.0, né con la release ufficiale kaiHEN 1.0.0. Possibili blocchi della console, danni ai dati e rischi per la NAND: si tratta di un progetto sperimentale, non verificato indipendentemente.

[Release 1.3.8](https://github.com/gqqcsu/nora2-semi-untethered/releases/tag/v1.3.8) · [Documentazione dei test](https://github.com/gqqcsu/nora2-semi-untethered/blob/main/docs/TESTING.md)

## Aggiornamento del 1° gennaio 2027 — Nora 2 Demo si adatta a kaiHEN 1.0.0

Il 1° gennaio alle 03:09 italiane sono stati pubblicati i sorgenti della 1.4.0, con adattamento a kaiHEN 1.0.0, ritorno automatico alla HOME dopo un avvio riuscito e miglioramenti di affidabilità derivati da Civ-Autoloader 1.7.8 beta. L'autore riferisce di aver verificato l'intero percorso fino a hbmenu dopo uno spegnimento completo. Un test separato ha raggiunto lo stato READY in 23,362 secondi al primo tentativo, ma utilizzava un componente HEN successivo al tag ufficiale: non è un benchmark del pacchetto ufficiale intatto. Il commit include uno ZIP; la documentazione riporta dati di integrità discordanti, quindi il pacchetto non è verificato. Il firmware esatto del nuovo test non è riconfermato e non ci sono prove indipendenti né un nuovo exploit kernel.

[Fonte 1](https://github.com/gqqcsu/nora2-semi-untethered/commit/1599590e14aa988e97ee99d23dee91da5865d52a)

## Aggiornamento del 1° gennaio 2027 — Confermata la distribuzione 1.4.0

La release ufficiale del progetto è ora verificabile: pubblicata alle 03:19 italiane del 1° gennaio, elenca lo ZIP v1.4.0 da 190.005 byte. Il digest SHA-256 restituito dall'API coincide con quello dichiarato nelle note di rilascio. Questo chiarisce la disponibilità e la coerenza dei metadati della release, non equivale a una verifica del contenuto scaricato. Restano le limitazioni dei test descritte sopra: nessuna prova indipendente, firmware preciso non riconfermato e componente HEN successivo al tag nel test cronometrato.

[Release originale](https://github.com/gqqcsu/nora2-semi-untethered/releases/tag/v1.4.0).
