---
slug: "kaihen-game-installer"
title: "KaiHEN Game Installer 1.1.0: un nuovo progetto per backup e homebrew"
description: "La 1.1.5 migliora il riconoscimento delle copie personali in formato NSD e la gestione delle configurazioni; NRO ora disponibile."
date: "2027-01-01"
category: loaders
projects: ["kaihen-game-installer"]
sources: ["https://github.com/artjsalina5/kaihen-game-installer","https://github.com/artjsalina5/kaihen-game-installer/releases/tag/v1.1.0","https://github.com/artjsalina5/kaihen-game-installer/releases/tag/v1.1.5","https://github.com/artjsalina5/kaihen-game-installer/commit/931ead4a139471a394cbe97baa779197834e5d7f395134e4487696361a2121b2","https://github.com/artjsalina5/kaihen-game-installer/releases/tag/v1.1.6","https://github.com/artjsalina5/kaihen-game-installer/commit/bfd61359aede45b5313e07b7818485fd28389a91dfdc5acddb181f8d9bfb75c0"]
cover: "images/covers/news/kaihen-game-installer.svg"
coverAlt: "KaiHEN Game Installer 1.1.0 — Gestione backup e homebrew"
---

KaiHEN Game Installer (KGI), di artjsalina5, è un programma non ufficiale per gestire copie personali dei giochi, derivato dal gestore SeedSwap, con crediti anche a Civ-Autoloader. Richiede kaiHEN, l'ambiente per eseguire applicazioni non ufficiali. Il 1° gennaio alle 03:28 italiane è stata pubblicata la versione 1.1.0. Tra le novità dichiarate c'è il riconoscimento del formato NSD per le copie personali. Il programma comprende anche la gestione dei collegamenti agli homebrew nella HOME.

## Requisiti e limiti

L'autore indica firmware 23.0.1 e kaiHEN 1.0.0. Le note della versione escludono per ora gli NSD via USB e i DLC integrati negli NSD. Le immagini del README provengono da un'anteprima su PC, non da un collaudo sulla console. La release GitHub è pubblica ma non elenca asset binari allegati: non abbiamo confermato il NRO. Non è un nuovo exploit. L'autore segnala rischi per la console e l'account; usare soltanto contenuti propri.

[Repository e sorgenti](https://github.com/artjsalina5/kaihen-game-installer) · [Note della versione 1.1.0](https://github.com/artjsalina5/kaihen-game-installer/releases/tag/v1.1.0)

## Aggiornamento del 1 gennaio 2027 — Disponibile la 1.1.5

La release è stata pubblicata alle 15:57 italiane e ora elenca il file kgi.nro (2.772.501 byte). Le note descrivono il riconoscimento dell'identificativo dei titoli nei contenitori NSD, la ricerca delle copie personali in più cartelle, informazioni sul formato e un'interfaccia più leggibile. Il codice integra il lettore NSD come submodule del progetto Ben216k/NSD e riconosce le configurazioni preesistenti di SeedSwap. Le cartelle di gioco già estratte vengono riconosciute ma non installate nella HOME.

Rimangono i requisiti dichiarati di firmware 23.0.1 e kaiHEN 1.0.0. L'asset è elencato nella release, non scaricato né collaudato indipendentemente. Nessuna garanzia di compatibilità universale o assenza di brick e ban. Solo copie personali.

[Release 1.1.5](https://github.com/artjsalina5/kaihen-game-installer/releases/tag/v1.1.5) · [Modifiche ai sorgenti](https://github.com/artjsalina5/kaihen-game-installer/commit/931ead4a139471a394cbe97baa779197834e5d7f395134e4487696361a2121b2)

## Aggiornamento del 2 gennaio 2027 — Disponibile la 1.1.6

KaiHEN Game Installer è un'app non ufficiale derivata da SeedSwap, un gestore delle copie personali dei giochi e dei collegamenti alle applicazioni non ufficiali. Funziona su console già abilitate tramite kaiHEN, l'ambiente homebrew, e non costituisce un nuovo metodo per modificare la console. La release 1.1.6 è uscita alle 04:25 italiane e comprende il file kgi.nro.

### Approfondimento tecnico

Il commit identificato come 1.1.6 rimuove le installazioni in background, aggiunge diagnostica di avvio e gestione dei contenuti aggiuntivi (AOC) nei contenitori NSD. Un'altra modifica antecedente alla pubblicazione riguarda l'integrazione dei sottomoduli FTP e notifiche nella compilazione automatica; non abbiamo verificato quali opzioni siano effettivamente abilitate nel binario. Restano i requisiti dichiarati 23.0.1 e kaiHEN 1.0.0, i rischi per console e account e l'assenza di prove indipendenti. Solo copie autorizzate.

[Release 1.1.6](https://github.com/artjsalina5/kaihen-game-installer/releases/tag/v1.1.6) · [Commit della versione](https://github.com/artjsalina5/kaihen-game-installer/commit/bfd61359aede45b5313e07b7818485fd28389a91dfdc5acddb181f8d9bfb75c0)
