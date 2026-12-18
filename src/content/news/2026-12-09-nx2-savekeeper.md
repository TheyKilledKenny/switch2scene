---
slug: "nx2-savekeeper"
title: "nx2-savekeeper: backup automatici dei salvataggi"
description: "Un servizio Docker per conservare versioni dei salvataggi nx2-flow via rete."
date: "2026-12-09"
category: homebrew
featured: false
projects: ["nx2-savekeeper"]
sources: ["https://github.com/LeanoJ/nx2-savekeeper","https://github.com/LeanoJ/nx2-savekeeper/commit/c1835de4c76affb3f5e63928d69f03a74f98c296","https://github.com/LeanoJ/nx2-savekeeper/pull/3"]
cover: "images/covers/news/nx2-savekeeper.svg"
coverAlt: "nx2-savekeeper — Backup versionati via rete"
---

nx2-savekeeper è un progetto indipendente che conserva sul PC o NAS le versioni dei salvataggi gestiti da nx2-flow sulla microSD. Il servizio Docker controlla la disponibilità della console via FTP o Transfer e acquisisce le modifiche quando la console è raggiungibile.

## Come funziona

I file vengono compressi e deduplicati tramite SHA-256; una politica di conservazione configurabile mantiene versioni giornaliere, settimanali e mensili. L'interfaccia web permette di scaricare o ripristinare una versione e segnala possibili perdite di progressi. Sono previste notifiche tramite Home Assistant, Discord e altri webhook.

## Limiti

Il servizio non può leggere direttamente i salvataggi nella memoria interna. Il ripristino richiede conferma e scrive sulla console; chiudere il gioco prima di ripristinare. L'interfaccia web non ha autenticazione predefinita: mantenerla su rete fidata o configurare una password. Il README documenta un'immagine Docker, ma non risulta una release GitHub; non abbiamo provato il servizio né verificato il firmware numerico.

[Progetto originale](https://github.com/LeanoJ/nx2-savekeeper).

## Aggiornamento del 16 dicembre 2026

La PR 5 integrata migliora la ricerca automatica di nomi e immagini dopo upload da Switch OLED, senza attendere la Switch 2. Non implica sincronizzazione universale dei salvataggi.

## Aggiornamento del 19 dicembre 2026

Con la PR #3, integrata il 15 dicembre, la versione OLED può sincronizzare più profili in un solo passaggio e inviare il primo salvataggio di un gioco anche senza uNSS. È utile quando il titolo non ha ancora una cartella sulla Switch 2. Lo sviluppatore riporta 246 test superati su Linux. Al momento della proposta restava da provare il flusso su una OLED reale.
