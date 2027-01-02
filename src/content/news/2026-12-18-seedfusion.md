---
slug: "seedfusion"
title: "SeedFusion: libreria giochi e supporto USB"
description: "Evoluzione di SeedSwap-MTP con interfaccia touch, gestione file e conversione durante il trasferimento."
date: "2026-12-18"
category: loaders
featured: false
projects: ["seedfusion"]
sources: ["https://github.com/yunwo-newbee/SeedFusion","https://github.com/yunwo-newbee/SeedFusion/commit/9e6623b98d8a1efbbd8289ba279924694fb50af9","https://github.com/oopuuu/SeedFusion/commit/a43be853b0c5bc97ca73e76ed6d6e47778367a49","https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.0.10","https://github.com/yunwo-newbee/SeedFusion/commit/c9f7f19ccdca2969569668b65947979b46ae17c1","https://github.com/yunwo-newbee/SeedFusion/commit/b7932d1f5103d7ce9395e85fc15c6340a4ecd146","https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.1.1","https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.1.2","https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.1.5","https://github.com/yunwo-newbee/SeedFusion/commit/3375253bf77f4daf801bc676fd0581bce3c68c69","https://github.com/yunwo-newbee/NX2-Cheat","https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.2.0","https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.2.1","https://github.com/yunwo-newbee/SeedFusion/commit/3e0fe31fee6eefe948105717217da05aea3a4f88"]
cover: "images/covers/news/seedfusion.svg"
coverAlt: "SeedFusion — Gestione libreria e USB"
---

SeedFusion è un'app non ufficiale che gestisce le copie personali dei giochi, i file e i salvataggi su Switch 2, anche tramite memorie USB. Deriva da SeedSwap-MTP, un gestore che converte i dati durante il trasferimento. Richiede kaiHEN, l'ambiente per eseguire software non ufficiale. Il README originale indica un motore di conversione allineato a SeedSwap 1.11.0 e una correzione separata per le letture da unità exFAT frammentate: da circa 3 a 59 MiB/s nel test dell'autore. La modifica dipende da varianti specifiche di kaiHEN e nx2-flow, un altro gestore di giochi.

## Requisiti e limiti

Ambiente kaiHEN compatibile e copie personali già decifrate. Nessun test indipendente, rischio perdita dati e ban; non estende il supporto firmware.

[Fonte originale](https://github.com/yunwo-newbee/SeedFusion).

## Aggiornamento del 19 dicembre 2026

Nel [codice della 1.0.3](https://github.com/yunwo-newbee/SeedFusion/commit/9e6623b98d8a1efbbd8289ba279924694fb50af9) arriva il convertitore PC 1.4. Ora può lavorare da solo, senza richiedere la struttura di cartelle di nx2-flow. Il componente integrato passa a un fork di nx2-flow 0.9.0. Lo sviluppatore ha anche rimosso la funzione di sblocco della lingua per regione. La modifica è documentata nei sorgenti, senza una verifica indipendente su console.

## Aggiornamento del 21 dicembre 2026 — Un fork sperimenta la scrittura diretta nella memoria interna

Il fork di oopuuu prova a evitare la necessità di spazio doppio sulla microSD durante i trasferimenti. Nei sorgenti del 21 dicembre i dati possono arrivare da USB, microSD o MTP direttamente alla memoria interna. È un intervento separato dal progetto principale. Mancano prove indipendenti sulla gestione degli errori durante la scrittura e sul recupero dopo un’interruzione.

[Fonte originale](https://github.com/oopuuu/SeedFusion/commit/a43be853b0c5bc97ca73e76ed6d6e47778367a49)

## Aggiornamento del 22 dicembre 2026 — Meno attese all’avvio e una correzione per Professor Layton

La **1.0.10** del progetto principale evita di riscrivere dati che non sono cambiati e conserva alcune informazioni sulla microSD per gli avvii successivi. La versione corregge anche un problema di avvio con Professor Layton e interviene sulla gestione dei salvataggi su scheda.

Queste modifiche appartengono al progetto di yunwo-newbee. La scrittura diretta nella memoria interna descritta nel precedente aggiornamento riguarda il fork di oopuuu.

[Fonte originale](https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.0.10) · [Fonte complementare](https://github.com/yunwo-newbee/SeedFusion/commit/c9f7f19ccdca2969569668b65947979b46ae17c1)

## Aggiornamento del 27 dicembre 2026 — Gruppi personalizzati nella versione 1.1.1

Il 26 dicembre SeedFusion ha introdotto nel codice della 1.1.1 la possibilità di creare gruppi con un nome, rinominarli o eliminarli. I dati del modulo SFCE sono organizzati per identificativo del gioco. La gestione della libreria, dei salvataggi e dei trasferimenti USB era già presente. Il progetto fa riferimento a un proprio ramo di kaiHEN.

[Fonte 1](https://github.com/yunwo-newbee/SeedFusion/commit/b7932d1f5103d7ce9395e85fc15c6340a4ecd146)

## Aggiornamento del 27 dicembre 2026 — Versione 1.1.1

Il pacchetto di SeedFusion e il convertitore per PC sono distribuiti separatamente. La versione del convertitore segue una numerazione propria.

[Versione 1.1.1 su GitHub, 26 dicembre 2026](https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.1.1)

## Aggiornamento del 27 dicembre 2026 — Nuovi formati e meno pause mentre si gioca

SeedFusion 1.1.2 legge anche i file di testo dei codici nei formati Atmosphère e Lichii. La funzione è disattivata in origine. Il pannello in sovrimpressione ora visualizza anche caratteri cinesi.

Per ridurre i piccoli scatti, gli sviluppatori hanno eliminato alcune letture periodiche della microSD e altre operazioni ripetute durante il gioco. Mancano confronti indipendenti sulla fluidità. La funzione in tempo reale richiede kaiHEN 20261219.1.

[Fonte 1](https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.1.2)

## Aggiornamento del 28 dicembre 2026 — La versione 1.1.5 corregge la lista dei codici

SeedFusion ora associa nomi e icone alla cartella del gioco corretto. In precedenza potevano comparire due voci per lo stesso slot oppure i dati del titolo usato come contenitore.

La release del 28 dicembre interviene anche su un arresto all’avvio con alcune mod. Il requisito dichiarato per le funzioni in tempo reale resta kaiHEN 20261219.1.

[Fonte 1](https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.1.5)

## Aggiornamento del 31 dicembre 2026 — SeedFusion 1.2.0 separa il modulo cheat

Il commit della 1.2.0, pubblicato il 31 dicembre alle 07:21 CET, conferma la rimozione del Cheat Engine, del pannello cheat e delle relative funzioni: sono ora sviluppati separatamente in NX2-Cheat. Resta una procedura di pulizia dei residui dei moduli precedenti per evitare crash dopo l’aggiornamento. Il progetto conserva inoltre le correzioni che evitano conversioni duplicate quando una versione del gioco è già in libreria e la scomparsa della copia in libreria e dell’icona durante l’aggiunta al menu HOME. Il README cita una build dedicata di kaiHEN 1.0.0 con supporto USB; non abbiamo verificato direttamente gli asset della release né effettuato prove su console. Non è un'estensione del supporto firmware.

[Modifiche ai sorgenti](https://github.com/yunwo-newbee/SeedFusion/commit/3375253bf77f4daf801bc676fd0581bce3c68c69) · [NX2-Cheat — repository e sorgenti](https://github.com/yunwo-newbee/NX2-Cheat)

## Aggiornamento del 1 gennaio 2027 — Confermati i pacchetti SeedFusion 1.2.0

La release del 31 dicembre alle 07:21 italiane elenca SeedFusion-v1.2.0.zip e un archivio separato per la variante USB di kaiHEN 1.0.0. È quindi confermata la distribuzione della versione descritta sopra; non sono stati verificati direttamente il contenuto dei file o il funzionamento su console. Il pacchetto USB non è la build ufficiale di kaiHEN e non dimostra supporto a firmware aggiuntivi.

[Release 1.2.0](https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.2.0)

## Aggiornamento del 2 gennaio 2027 — SeedFusion 1.2.1 corregge un crash nei salvataggi

La versione **1.2.1**, pubblicata alle 03:07 italiane, affronta un arresto durante il caricamento dei salvataggi quando sono attive alcune modifiche al codice del gioco. L'autore riferisce che il salvataggio di Fire Emblem: Fortune's Weave con una specifica mod torna a caricarsi. Non significa che recuperi dati già danneggiati o risolva tutti i crash: è prudente conservare un backup separato. La release elenca un archivio ZIP.

### Approfondimento tecnico

Il difetto 2168-0001 derivava dal calcolo dell'allineamento dei moduli: SeedFusion usava 64 KiB invece delle pagine da 4 KiB effettive di kaiHEN 1.0.0. La correzione ricalcola dinamicamente la disposizione dei moduli e i riferimenti tra essi. Allinea inoltre la versione visualizzata dall'app alla 1.2.1. NX2-Cheat, il modulo separato per i trucchi, non torna a essere integrato. Nessun test indipendente, né nuovo firmware numerico verificato per questa release.

[Release 1.2.1](https://github.com/yunwo-newbee/SeedFusion/releases/tag/v1.2.1) · [Modifica ai sorgenti](https://github.com/yunwo-newbee/SeedFusion/commit/3e0fe31fee6eefe948105717217da05aea3a4f88)
