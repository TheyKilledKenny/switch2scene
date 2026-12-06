---
slug: "kaihen-plugin-globali-aggiornamenti"
title: "kaiHEN: moduli globali, gestione dei plugin e ricerca sugli aggiornamenti"
description: "Le proposte di dicembre puntano a semplificare le mod e a studiare gli avvisi di aggiornamento; non sono ancora una nuova release."
date: "2026-12-06"
category: jailbreak
featured: true
projects: ["kaihen"]
sources: ["https://github.com/ouncebrew/kaihen/releases/tag/20261201.1","https://github.com/ouncebrew/kaihen/pull/54","https://github.com/ouncebrew/kaihen/pull/61","https://github.com/ouncebrew/kaihen/pull/60","https://github.com/ouncebrew/kaihen/issues/53","https://github.com/ouncebrew/kaihen/issues/39","https://github.com/ouncebrew/kaihen/issues/59","https://github.com/ouncebrew/kaihen/issues/57","https://github.com/ouncebrew/kaihen/issues/45","https://github.com/ouncebrew/kaihen/issues/56"]
cover: "images/covers/news/kaihen-plugin-globali-aggiornamenti.svg"
coverAlt: "kaiHEN — Nuove proposte per mod e plugin"
---

Mentre la versione ufficiale di kaiHEN rimane la **20261201.1**, tra il 3 e il 5 dicembre sono emerse proposte che mostrano in quale direzione potrebbe evolvere l'ambiente homebrew della Switch 2. La novità non è un nuovo jailbreak: riguarda soprattutto l'integrazione dei moduli e il lavoro sui servizi di sistema.

## Moduli globali per LayeredFS

La PR #54 propone di caricare moduli di codice comuni a più giochi, senza dover duplicare lo stesso modulo nelle cartelle di ogni titolo. La proposta distingue i giochi nativi Switch 2 da quelli Switch 1 a 64 bit, assegnando i moduli agli slot disponibili senza sovrascrivere quelli già presenti.

L'autore riferisce test unitari riusciti e prove su hardware con firmware **23.0.1**, su giochi di entrambe le generazioni. La PR è aperta: la funzionalità non fa ancora parte della release ufficiale.

## Plugin e aggiornamenti

La richiesta #53 nasce dall'esperienza di SW2Transfer: aggiornare un plugin in background oggi può richiedere il riavvio della console. Si discute quindi la possibilità di sostituirlo senza riavviare l'intero ambiente. È una richiesta, non una funzione disponibile.

Il 5 dicembre la PR #61 ha inoltre proposto un plugin sperimentale per lo studio dello stato degli aggiornamenti di sistema sul firmware **23.0.0**. Il precedente strumento di ricerca FS Remote (#60) risulta chiuso. L'autore documenta misure sul firmware indicato, ma non un metodo universale né un aggiornamento di kaiHEN. Intervenire sui dati di sistema comporta rischi importanti.

## Stabilità e sicurezza

Le discussioni riguardano anche la riattivazione del netloader, la compatibilità con API di modding di Atmosphère, i problemi con la rimozione della microSD e il backup dei dati di calibrazione. La segnalazione sulle latenze di lettura di grandi immagini RomFS è stata chiusa senza una correzione verificata; non va interpretata come un bug risolto. Anche il backup automatico di PRODINFO rimane una proposta, non un sistema di ripristino dimostrato.

Per ora non emerge alcun nuovo supporto confermato al firmware 23.5.0. Le modifiche dei singoli fork vanno considerate separatamente dalla distribuzione ufficiale. kaiHEN resta sperimentale e un homebrew non affidabile può danneggiare la memoria interna.
