---
slug: "kaiupdater"
title: "KaiUpdater 0.1.0: aggiornare gli homebrew con verifica e recupero"
description: "Un gestore nativo per le applicazioni NRO, distinto da kaiHEN Updater."
date: "2026-12-10"
category: homebrew
featured: false
projects: ["kaiupdater"]
sources: ["https://github.com/thedavidweng/kaiupdater/releases/tag/v0.1.0","https://github.com/thedavidweng/kaiupdater","https://github.com/thedavidweng/kaiupdater/commit/3faebbdf7ea158d399ff161ff4c8403a789170e8","https://github.com/thedavidweng/kaiupdater/commit/72ba1a69306b2cc872d8aac0eee9868444618740","https://github.com/thedavidweng/kaiupdater/commit/3076cf5d5785c929c89e99e9e06dff9f81f47865","https://github.com/thedavidweng/kaiupdater/commit/79429c7a190170991a9edf26f6c6892cc9c9cc37"]
cover: "images/covers/news/kaiupdater.svg"
coverAlt: "KaiUpdater — 0.1.0"
---

La prima release pubblica, del 2 dicembre, introduce un gestore per aggiornare gli homebrew già presenti sulla microSD. KaiUpdater di thedavidweng è distinto da kaiHEN Updater: quest'ultimo riguarda HEN, mentre qui si aggiornano applicazioni NRO.

Il catalogo iniziale contiene 91 pacchetti Switch 2 e quattro voci da aggiornare manualmente. Il programma identifica le versioni locali, gestisce la scelta tra repository e fork, verifica i certificati TLS e le impronte SHA-256 degli asset. La procedura utilizza backup e un registro di recupero per gli aggiornamenti interrotti.

Il README dichiara prove iniziali su console 23.0.1 per rilevamento, aggiornamento NRO ed estrazione di ZIP con un singolo NRO. Non scrive kaiHEN, plugin o file di sistema, e non aggiorna se stesso. I pacchetti più complessi richiedono ancora intervento manuale. Le prove sono dichiarate dall'autore, non indipendenti; l'accesso a Internet comporta rischi per la console e l'account.

## Aggiornamento del 18 dicembre 2026

La PR 37 separa la gestione dell'inventario dal thread di lavoro e introduce una cache dell'inventario delle sorgenti. È una riorganizzazione del codice, non una nuova release verificata.

[Fonte](https://github.com/thedavidweng/kaiupdater/commit/3faebbdf7ea158d399ff161ff4c8403a789170e8).

## Aggiornamento del 26 dicembre 2026 — Meno lavoro per ricontrollare il catalogo

La modifica del 26 dicembre ottimizza la verifica del catalogo e la gestione dei dati già scaricati. L’app si occupa degli homebrew in formato NRO. Non aggiorna kaiHEN. Il cambiamento compare nei sorgenti e non indica una nuova release.

[Fonte 1](https://github.com/thedavidweng/kaiupdater/commit/72ba1a69306b2cc872d8aac0eee9868444618740)

## Aggiornamento del 27 dicembre 2026 — Come cambia il caricamento del catalogo

Le modifiche del 27 dicembre raggruppano le scritture nella cache ed evitano di caricare più volte la stessa risorsa. Quando diverse voci condividono un’immagine, l’app può riutilizzarla.

Il lavoro riguarda anche il modo in cui l’interfaccia aggiorna le singole righe dell’inventario. Sono modifiche ai sorgenti, senza una nuova release confermata.

[Fonte 1](https://github.com/thedavidweng/kaiupdater/commit/3076cf5d5785c929c89e99e9e06dff9f81f47865) · [Fonte 2](https://github.com/thedavidweng/kaiupdater/commit/79429c7a190170991a9edf26f6c6892cc9c9cc37)
