---
slug: "store-homebrew-brewstore-sw2store"
title: "Store homebrew: Brewstore accelera i download e SW2 Store migliora gli aggiornamenti"
description: "Brewstore 1.4.1 e SW2 Store 2.15 rendono più pratiche l'installazione e la gestione delle app."
date: "2026-12-06"
category: homebrew
featured: false
projects: ["brewstore","sw2store"]
sources: ["https://github.com/HerXayah/brewstore/releases/tag/1.4.1","https://github.com/HerXayah/brewstore/compare/1.4.0...1.4.1","https://github.com/theeteempire/sw2store/releases/tag/v2.9","https://github.com/theeteempire/sw2store/releases/tag/v2.13","https://github.com/theeteempire/sw2store/releases/tag/v2.15","https://github.com/theeteempire/sw2store-backups","https://github.com/theeteempire/sw2store-backups/releases/tag/nro-archive","https://github.com/HerXayah/brewstore/releases/tag/1.6.0","https://github.com/HerXayah/brewstore/compare/1.4.1...1.6.0","https://github.com/HerXayah/brewstore/releases/tag/1.6.2","https://github.com/HerXayah/brewstore/releases/tag/1.6.1","https://github.com/HerXayah/brewstore/compare/1.6.0...1.6.2","https://github.com/HerXayah/brewstore/commit/32b717c10dfde479404e27e8c9f6e641a12370b8","https://github.com/HerXayah/brewstore/releases/tag/1.6.3"]
cover: "images/covers/news/store-homebrew-brewstore-sw2store.svg"
coverAlt: "Homebrew store — Download e aggiornamenti"
---

Due store homebrew indipendenti hanno ricevuto aggiornamenti importanti tra il 5 e il 6 dicembre.

## Brewstore 1.4.1

Il changelog del progetto HerXayah mostra lo spostamento del download e dell'estrazione in un thread dedicato, oltre all'introduzione dei download paralleli. L'obiettivo è rendere il catalogo più reattivo quando si installano programmi. La release contiene il NRO e un file con i checksum; non sono stati pubblicati benchmark che quantifichino il guadagno.

## SW2 Store 2.15

La serie 2.9–2.15 ha introdotto l'avvio con catalogo in cache, aggiornamenti cumulativi, correzioni nella cancellazione delle applicazioni e una gestione più coerente dei percorsi visibili a hbmenu. La 2.15 aggiunge il controllo manuale della versione dello store nelle impostazioni e migliora la lettura del suo file di stato.

Sono strumenti per un ambiente homebrew funzionante, non exploit. Utilizzate cataloghi affidabili e verificate la provenienza delle app: installazione e aggiornamento di software homebrew possono modificare file della microSD.

## Aggiornamento del 9 dicembre 2026 — un archivio di riserva per le app

Il progetto SW2 Store documenta un archivio separato per mantenere disponibili i file NRO anche quando i link originali smettono di funzionare. Il sistema descritto sincronizza il catalogo, calcola SHA-256 e conserva le due versioni più recenti di ogni app; i file oltre 32 MiB restano esclusi dal backup. Il catalogo può indicare un URL alternativo per il download. Si tratta di una misura di disponibilità, non di una garanzia di sicurezza o autenticità del software. Non abbiamo verificato indipendentemente il funzionamento della sincronizzazione né la disponibilità di tutti gli asset.

[Repository dell'archivio](https://github.com/theeteempire/sw2store-backups).

## Aggiornamento del 13 dicembre 2026 — Brewstore 1.6.0

La nuova release introduce filtri per categoria e modifiche al sistema di ricaricamento dei plugin. Il confronto con 1.4.1 mostra inoltre interventi sulla gestione delle dipendenze, dei manifest e delle installazioni, con nuovi test dedicati. La release non documenta una verifica indipendente su hardware: non va interpretata come garanzia di compatibilità con ogni plugin.

[Release 1.6.0](https://github.com/HerXayah/brewstore/releases/tag/1.6.0) · [Confronto delle modifiche](https://github.com/HerXayah/brewstore/compare/1.4.1...1.6.0).

## Aggiornamento del 31 dicembre 2026 — Brewstore 1.6.2

Le versioni 1.6.1 e 1.6.2 sono state pubblicate il 15 dicembre 2026 con NRO e checksum. Il confronto con 1.6.0 mostra una correzione nel riconoscimento temporale delle release e l'estensione delle destinazioni consentite ai pacchetti del catalogo, includendo le cartelle LayeredFS associate a un program ID. Non risultano prove indipendenti. Installare soltanto pacchetti di provenienza affidabile.

[Release e download](https://github.com/HerXayah/brewstore/releases/tag/1.6.2) · [Confronto delle modifiche](https://github.com/HerXayah/brewstore/compare/1.6.0...1.6.2).

## Aggiornamento del 1° gennaio 2027 — Diagnostica delle connessioni nei sorgenti di Brewstore

Il 1° gennaio alle 01:09 italiane è stata integrata una modifica che rende più comprensibili gli errori TLS durante il download dei cataloghi. L'app distingue gli errori di certificato e segnala possibili problemi di data e ora della console; in caso di catalogo vuoto conserva il messaggio specifico invece di mostrare soltanto un avviso generico. La verifica dei certificati non viene disattivata. Il codice include nuovi test, ma non abbiamo verificato una nuova release o il funzionamento su console. La versione 1.6.3 indicata da un catalogo esterno non è ancora confermata dalle fonti originali.

[Fonte originale](https://github.com/HerXayah/brewstore/commit/32b717c10dfde479404e27e8c9f6e641a12370b8)

## Aggiornamento del 1° gennaio 2027 — Brewstore 1.6.3 disponibile

La versione 1.6.3 di Brewstore è stata pubblicata il 1° gennaio alle 01:19 italiane. La release elenca brewstore.nro e SHA256SUMS.txt; il changelog conferma l'integrazione della PR 5 per rendere più chiari gli errori TLS durante il recupero dei cataloghi. Non sono documentate altre novità funzionali rispetto alle correzioni descritte sopra. Nessun test indipendente del binario o nuova compatibilità firmware verificata.

[Release ufficiale](https://github.com/HerXayah/brewstore/releases/tag/1.6.3).
