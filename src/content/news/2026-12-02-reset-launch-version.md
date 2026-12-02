---
slug: "reset-launch-version"
title: "Reset Launch Version: tornare alla versione originale di un gioco"
description: "Una nuova utility homebrew prova a rimuovere il requisito minimo di avvio registrato per un titolo."
date: "2026-12-02"
category: homebrew
featured: false
projects: ["reset-launch-version"]
sources: ["https://github.com/Pyro1992/reset-launch-version"]
---

Chi utilizza una cartuccia dopo aver avviato un aggiornamento più recente può incontrare un blocco all'avvio della versione precedente. Reset Launch Version di Pyro1992 è un piccolo progetto dedicato a questo specifico problema.

L'applicazione elenca i titoli conosciuti dalla console e il requisito minimo di avvio registrato. L'obiettivo è reimpostare quel requisito, consentendo di utilizzare la versione originale disponibile sulla cartuccia quando gli altri requisiti sono soddisfatti.

## ⚠️ Non è un downgrade del firmware

L'utility non installa o disinstalla aggiornamenti, non seleziona arbitrariamente una versione del gioco e non modifica il firmware della console. Il titolo deve essere registrato nel menu HOME e serve un ambiente kaiHEN attivo.

Il repository contiene sorgenti e istruzioni di compilazione. Al momento non risultano binari pubblicati né una conferma indipendente del funzionamento. Anche se l'app non è progettata per modificare direttamente i salvataggi, un gioco precedente potrebbe non riuscire a leggere dati creati da una versione più recente: effettuate sempre un backup.
