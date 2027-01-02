---
slug: "reset-launch-version"
title: "Reset Launch Version: tornare alla versione originale di un gioco"
description: "Una nuova utility homebrew prova a rimuovere il requisito minimo di avvio registrato per un titolo."
date: "2026-12-02"
category: homebrew
featured: false
projects: ["reset-launch-version"]
sources: ["https://github.com/cainan-c/reset-launch-version","https://github.com/Pyro1992/reset-launch-version","https://github.com/Pyro1992/reset-launch-version/compare/cainan-c:kaihen...Pyro1992:kaihen"]
---

Chi utilizza una cartuccia dopo aver avviato un aggiornamento più recente può incontrare un blocco all'avvio della versione precedente. Reset Launch Version di cainan-c, ripreso nel fork di Pyro1992 è un piccolo progetto dedicato a questo specifico problema.

L'applicazione elenca i titoli conosciuti dalla console e il requisito minimo di avvio registrato. L'obiettivo è reimpostare quel requisito, consentendo di utilizzare la versione originale disponibile sulla cartuccia quando gli altri requisiti sono soddisfatti.

## ⚠️ Non è un downgrade del firmware

L'utility non installa o disinstalla aggiornamenti, non seleziona arbitrariamente una versione del gioco e non modifica il firmware della console. Il titolo deve essere registrato nel menu HOME e serve un ambiente kaiHEN attivo.

Il repository contiene sorgenti e istruzioni di compilazione. Al momento non risultano binari pubblicati né una conferma indipendente del funzionamento. Anche se l'app non è progettata per modificare direttamente i salvataggi, un gioco precedente potrebbe non riuscire a leggere dati creati da una versione più recente: effettuate sempre un backup.

## Rettifica del 2 gennaio 2027 — Il progetto originale

Il repository originale è quello di cainan-c, creato il 20 novembre 2026. La variante di Pyro1992, creata il 2 dicembre, è un fork: GitHub conferma che i due rami kaihen sono identici al momento della verifica. Non è quindi una seconda applicazione né una nuova funzionalità.

### Approfondimento tecnico

La documentazione identifica il servizio NS per l'elenco dei titoli e AVM per il requisito di avvio. Il cambiamento riguarda soltanto quest'ultimo, non la versione del sistema operativo, le licenze o i file di aggiornamento. Il README descrive un'applicazione compilabile con ounce-devkit, non un test indipendente su console. Non è verificata una compatibilità con nuovi firmware.

[Repository originale](https://github.com/cainan-c/reset-launch-version) · [Fork](https://github.com/Pyro1992/reset-launch-version)
