---
slug: "chlorine-crash-reporter"
title: "Chlorine 1.1.1: crash report leggibili per chi sviluppa mod su Switch 2"
description: "Crash reporter non cifrato per sviluppatori Switch 2."
date: "2026-12-09"
category: homebrew
featured: false
projects: ["chlorine"]
sources: ["https://github.com/Ben216k/Chlorine/releases/tag/v1.1.1","https://github.com/Ben216k/Chlorine","https://github.com/Ben216k/kaihen/releases/tag/20261207.chlorine","https://github.com/ouncebrew/kaihen/pull/66","https://github.com/Ben216k/Chlorine/commit/730e1ea9680c550ee756f6bff8b8f2038a95f060","https://github.com/ouncebrew/kaihen/pull/77","https://github.com/Ben216k/Chlorine/commit/323530c0f3a9413393aaa4d80af3ccb8a18e58c3","https://github.com/Ben216k/Chlorine/commit/2bab81c184050f591a0e3de894d205e1338c9f52","https://github.com/ouncebrew/kaihen/pull/89","https://github.com/Ben216k/Chlorine/releases/tag/v1.3.0","https://github.com/ouncebrew/kaihen/commit/87c460fadfa3f4c54484d4d24d2d5e271935cb48","https://github.com/ouncebrew/kaihen/commit/ae516940b287d0f4e4a44e48d5fa7180f12f08ef","https://github.com/ouncebrew/hpak-repo/commit/2225e6981190cfc0120f163360378e952da98a40","https://github.com/Ben216k/Chlorine/releases/tag/v1.3.1"]
cover: "images/covers/news/chlorine-crash-reporter.svg"
coverAlt: "Chlorine — Diagnostica dei crash"
---

Il 9 dicembre Ben216k ha pubblicato Chlorine 1.1.1, uno strumento per sviluppatori che sostituisce il modulo di sistema creport e rende leggibili i rapporti di crash. Il report include backtrace, registri, moduli caricati e mappa della memoria; l'app homebrew permette di esportarlo sulla microSD. La release corregge letture troppo brevi e semplifica il log.

## Un requisito importante

Chlorine richiede il fork kaiHEN dell'autore, perché il caricamento di moduli nei programmi di sistema non è ancora una capacità generale della release ufficiale. La proposta upstream #66 è pertinente ma non equivale a una release. Il firmware numerico non è indicato nelle note.

## Rischi e limiti

Il progetto scrive nella cronologia errori della console e avverte esplicitamente del rischio di ban in caso di ritorno online. Non intercetta tutti i tipi di crash. È uno strumento per ricerca e sviluppo, non un nuovo exploit; nessun test indipendente è disponibile.

## Aggiornamento dell'11 dicembre

La [PR #66](https://github.com/ouncebrew/kaihen/pull/66), ancora aperta, estende le modifiche CodeFS (codice eseguibile) ad alcuni programmi di sistema e applet. Non estende RomFS, non include i programmi dati e non modifica i processi già avviati prima di HEN, come il menu HOME. L'autore dichiara test su creport e Album, non verificati indipendentemente. Il fork richiesto è 20261207.chlorine, basato sul commit 28e3044: il firmware di riferimento della scena è 23.0.1, ma la documentazione di Chlorine non dichiara un test su una versione numerica specifica. Non è una nuova release upstream né un bypass per 23.6.0.

## Aggiornamento del 17 dicembre 2026

Il codice 1.2.1 riconosce il nuovo formato del crash reporter proposto in kaiHEN; binari non confermati.

## Aggiornamento del 21 dicembre 2026 — Un registro dei crash integrato in kaiHEN

La proposta **#77** di Ben216k porterebbe in kaiHEN la parte di Chlorine che scrive i rapporti di arresto. Chi segnala un problema potrebbe allegare un file di testo con i dettagli dell’errore. Chlorine 1.2.1 sa già leggere il formato proposto.

La richiesta è ancora aperta al 21 dicembre. Il sistema proposto non copre gli arresti dei moduli KIP e la sua presenza nel codice in revisione non implica che sia incluso nella release ufficiale.

[Fonte originale](https://github.com/ouncebrew/kaihen/pull/77)

## Aggiornamento del 26 dicembre 2026 — Chlorine identifica i plugin nei rapporti di errore

Il codice della 1.3.0 riconosce i nomi dei programmi di sistema e controlla la presenza delle funzioni di diagnostica di kaiHEN. Il 26 dicembre sono arrivati anche i nomi dei plugin nei rapporti e correzioni per i casi in cui mancava la sequenza delle chiamate.

Serve una variante compatibile di kaiHEN. L’autore segnala rischi di ban legati alle modifiche dei moduli di sistema. La proposta 89 per integrare la funzione è ancora aperta. Non abbiamo confermato una distribuzione della 1.3.0 già compilata.

[Fonte 1](https://github.com/Ben216k/Chlorine/commit/323530c0f3a9413393aaa4d80af3ccb8a18e58c3) · [Fonte 2](https://github.com/Ben216k/Chlorine/commit/2bab81c184050f591a0e3de894d205e1338c9f52) · [Fonte 3](https://github.com/ouncebrew/kaihen/pull/89)

## Aggiornamento del 28 dicembre 2026 — Chlorine 1.3.0 avvisa quando un crash può sfuggire

La versione del 28 dicembre spiega quando non riuscirà a intercettare nuovi arresti. Legge anche i rapporti di kaihen-creport e mostra il nome dei programmi di sistema e dei plugin al posto degli identificativi numerici.

La vista completa include errori raccolti da altri componenti. L’autore avverte che alcuni rapporti possono contenere il numero di serie della console e i nomi delle reti Wi-Fi. Evitate di pubblicare quei file.

[Fonte 1](https://github.com/Ben216k/Chlorine/releases/tag/v1.3.0)

## Aggiornamento del 29 dicembre 2026 — La diagnostica entra nel codice upstream di kaiHEN

Le proposte [#77](https://github.com/ouncebrew/kaihen/pull/77) e [#89](https://github.com/ouncebrew/kaihen/pull/89) sono state integrate nel ramo principale alle 18:09 UTC del 29 dicembre: la prima riguarda i rapporti di crash integrati, la seconda la segnalazione degli arresti dei plugin. Chlorine resta uno strumento distinto per consultare i rapporti. Le nuove funzioni non sono ancora confermate nella release stabile di kaiHEN e non intercettano ogni arresto; resta valido l'avviso sui dati potenzialmente sensibili nei log. Firmware di riferimento della scena 23.0.1, nessun nuovo firmware supportato dimostrato.

[Merge della diagnostica](https://github.com/ouncebrew/kaihen/commit/87c460fadfa3f4c54484d4d24d2d5e271935cb48) · [Merge dei report plugin](https://github.com/ouncebrew/kaihen/commit/ae516940b287d0f4e4a44e48d5fa7180f12f08ef)

## Aggiornamento del 31 dicembre 2026 — Chlorine entra nel catalogo hpak

Il merge del 31 dicembre aggiunge al catalogo hpak Chlorine 1.3.1 e Chlorinate 1.0.0. Per Chlorine, il manifesto indica kaiHEN 1.0.0 o successivo e la correzione di un avviso sulla compatibilità con 1.0.0. L'integrazione nel catalogo è confermata; non abbiamo verificato direttamente il nuovo binario né il funzionamento su console. I rapporti possono contenere dati identificativi e non vanno pubblicati senza controlli.

[Fonte originale](https://github.com/ouncebrew/hpak-repo/commit/2225e6981190cfc0120f163360378e952da98a40)

## Aggiornamento del 31 dicembre 2026 — NRO 1.3.1 confermato

La release del 29 dicembre alle 22:31 UTC elenca chlorine.nro e conferma che non è più necessario un fork: kaiHEN 1.0.0 integra il crash reporter, mentre l'app estrae e visualizza i rapporti. Non è stato eseguito un test indipendente. La release non contiene più il sostituto rtld del crash reporter.

[Release 1](https://github.com/Ben216k/Chlorine/releases/tag/v1.3.1)
