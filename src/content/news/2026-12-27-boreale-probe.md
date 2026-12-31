---
slug: "boreale-probe"
title: "Boréale Probe confronta i risultati di due test su Switch 2"
description: "Quali funzioni di PlayGuard e Pulka possono funzionare sulla tua console? Boréale Probe esegue i controlli che scegli e distingue ciò che è disponibile, ciò che è escluso e ciò che resta da misurare."
date: "2026-12-27"
category: homebrew
projects: ["boreale-probe"]
sources: ["https://github.com/boreale-labs/boreale-probe","https://github.com/boreale-labs/boreale-probe/commit/339d3fd2bded76a25fb3d6fd1068c82a8faf79a8","https://github.com/boreale-labs/boreale-probe/blob/9485665461809a4308f3ed3c4995f094363ad18b/README.md","https://github.com/boreale-labs/boreale-probe/commit/fdf0338a5223700dace3cff4fcafe68c8c2ad3bc","https://github.com/boreale-labs/boreale-probe/commit/e25038b6237b757abe60f1a1bd287f118cc3cbde","https://github.com/boreale-labs/boreale-probe/commit/07fccc972f4d72e46c7a6a381c3e88acd48dce21"]
cover: "images/covers/news/boreale-probe.svg"
coverAlt: "Boréale Probe — Due rapporti a confronto"
---

Quali funzioni di PlayGuard e Pulka possono funzionare sulla tua console? Boréale Probe esegue i controlli che scegli e distingue ciò che è disponibile, ciò che è escluso e ciò che resta da misurare.

## Due rapporti a confronto

Con la modifica del 27 dicembre puoi confrontare due rapporti salvati sulla microSD. Se una funzione smette di rispondere dopo un cambio di configurazione, la scheda Compare permette di individuare le differenze senza scorrere due registri riga per riga.

## Requisiti e limiti

Esistono compilazioni separate per Switch e Switch 2. Serve un ambiente homebrew già funzionante e una scheda per conservare i risultati. PlayGuard e Pulka funzionano anche senza questa utilità.

Il rapporto descrive i servizi accessibili durante la prova. Un controllo saltato lascia la domanda aperta. La novità è documentata nei sorgenti, senza conferma del pacchetto compilato o di un firmware minimo.

[Progetto su GitHub](https://github.com/boreale-labs/boreale-probe) · [Modifica documentata](https://github.com/boreale-labs/boreale-probe/commit/339d3fd2bded76a25fb3d6fd1068c82a8faf79a8)

## Aggiornamento del 27 dicembre 2026 — Quali prove possono lasciare modifiche permanenti

La documentazione distingue i controlli in sola lettura da undici prove che scrivono dati sulla console. Nessuna di queste ultime è selezionata in partenza e gli autori dichiarano di non averle ancora eseguite su Switch 2.

Alcune operazioni sul controllo parentale non possono essere annullate. Per consultare la diagnostica è prudente limitarsi alle prove in sola lettura. Il rapporto salvato sulla microSD non è una copia di sicurezza della configurazione.

[Fonte 1](https://github.com/boreale-labs/boreale-probe/blob/9485665461809a4308f3ed3c4995f094363ad18b/README.md)

## Aggiornamento del 31 dicembre 2026 — I plugin si adeguano a kaiHEN 1.0.0

La modifica del 30 dicembre adatta i due plugin Switch 2 a libkaihen 1.0.0, con uno stack dedicato per superare il limite iniziale di 8 KiB del thread principale. Il programma evita di avviare i nuovi plugin sotto versioni precedenti di kaiHEN e registra nel rapporto il numero del protocollo HEN. Sono modifiche ai sorgenti: non risulta una release pubblica né una nuova prova hardware. Restano valide le cautele sulle prove che scrivono dati.

[Fonte 1](https://github.com/boreale-labs/boreale-probe/commit/fdf0338a5223700dace3cff4fcafe68c8c2ad3bc)

## Aggiornamento del 31 dicembre 2026 — Preparativi per il runtime plugin 3

Il commit del 31 dicembre aggiorna la toolchain Switch 2 per accettare anche il terzo handle previsto dal runtime plugin 3 di kaiHEN. Si tratta di compatibilità preparata nei sorgenti, non di una nuova release o di un collaudo hardware; restano valide le cautele sulle prove che scrivono dati.

[Fonte originale](https://github.com/boreale-labs/boreale-probe/commit/e25038b6237b757abe60f1a1bd287f118cc3cbde)

## Aggiornamento del 31 dicembre 2026 — Un esperimento per aprire il menu homebrew dalla HOME

Il commit del 31 dicembre introduce hbicon, un esperimento separato per ottenere una voce HOME che apre il menu homebrew. Richiede un ambiente kaiHEN già funzionante e SeedSwap; non è un nuovo entrypoint. I sorgenti comprendono test sintetici del pacchetto e una configurazione CI per il relativo artefatto, ma non dimostrano un avvio su console e l'autore esclude esplicitamente questa funzione dalle release. L'installazione di titoli non firmati modifica il database dei titoli e comporta rischi di blocco della console e ban: non è una funzione pronta per l'uso ordinario.

[Fonte originale 1](https://github.com/boreale-labs/boreale-probe/commit/07fccc972f4d72e46c7a6a381c3e88acd48dce21)
