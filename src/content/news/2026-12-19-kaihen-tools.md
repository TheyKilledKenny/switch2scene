---
slug: "kaihen-tools"
title: "kaiHEN Tools 0.2.3: pannello più stabile e un fork in inglese"
description: "L'overlay per gestire i plugin evita blocchi e spegnimenti accidentali del menu. Il fork inglese mantiene le funzioni dell'originale."
date: "2026-12-19"
category: homebrew
projects: ["kaihen-tools"]
sources: ["https://github.com/Pyro1992/kaihen-tools","https://github.com/Pyro1992/kaihen-tools/releases/tag/v0.2.2","https://github.com/Pyro1992/kaihen-tools/releases/tag/v0.2.3","https://github.com/DaanVanHorssen/kaihen-tools-english/releases/tag/v0.2.3-english","https://github.com/DaanVanHorssen/kaihen-tools-english"]
cover: "images/covers/news/kaihen-tools.svg"
coverAlt: "kaiHEN Tools — Controllo dei plugin da Ultrahand"
---

**kaiHEN Tools** è un pannello per controllare i componenti aggiuntivi (plugin) di kaiHEN, l'ambiente che consente di avviare software non ufficiale su Switch 2. Si apre tramite Ultrahand, il menu sovrapposto ai giochi, e permette di vedere quali plugin sono attivi, spegnerli o riavviarli senza riavviare l'intera console. Con il componente sys-haze si può anche attivare o disattivare il trasferimento di file via USB (MTP).

La prima release 0.2.2 del 18 dicembre 2026 ha introdotto questi comandi. La **0.2.3**, pubblicata da Pyro1992 il 23 dicembre, corregge il blocco del pannello durante la consultazione dei plugin e impedisce lo spegnimento accidentale del gestore degli overlay. Il 2 gennaio 2027 alle 00:24 italiane è stato pubblicato anche **kaiHEN Tools English**, una variante di DaanVanHorssen che traduce l'interfaccia dal tedesco all'inglese. Non aggiunge nuove capacità rispetto alla 0.2.3 originale.

Entrambe le release elencano il file overlay. Occorrono una build di kaiHEN che supporti i comandi sui plugin e Ultrahand per Switch 2. L'autore della traduzione dichiara di averla provata su una console reale con kaiHEN 1.0.0; il firmware numerico di quella prova non è indicato. Non abbiamo effettuato test indipendenti.

## Approfondimento tecnico

La 0.2.3 interroga kaiHEN in background e serializza le azioni: i comandi inviati durante un'operazione non vengono accodati per un'esecuzione successiva. La correzione riconosce il nome nx-ovlloader, oltre al precedente ovll, e consente di riavviare il gestore degli overlay senza spegnerlo accidentalmente. Il riavvio dell'intero kaiHEN rimane fuori dalle funzioni del pannello. La release originale richiede un ramo compatibile con le azioni sui plugin.

Il fork inglese rimuove un testo di suggerimento e nasconde la sezione USB se sys-haze non è installato. Le altre funzioni restano quelle dell'originale, compresa la gestione dei plugin. La compatibilità può cambiare con le revisioni di kaiHEN e Ultrahand: non è dimostrato il supporto di tutte le build.

[Release originale 0.2.3](https://github.com/Pyro1992/kaihen-tools/releases/tag/v0.2.3) · [Fork inglese](https://github.com/DaanVanHorssen/kaihen-tools-english/releases/tag/v0.2.3-english)

**Integrazione del 2 gennaio 2027:** aggiunte le correzioni dell'upstream 0.2.3 e la disponibilità della variante inglese, distinguendo autori e funzionalità.
