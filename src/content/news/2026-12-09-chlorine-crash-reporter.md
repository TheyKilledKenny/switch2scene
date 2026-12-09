---
slug: "chlorine-crash-reporter"
title: "Chlorine 1.1.1: crash report leggibili per chi sviluppa mod su Switch 2"
description: "Crash reporter non cifrato per sviluppatori Switch 2."
date: "2026-12-09"
category: homebrew
featured: false
projects: ["chlorine"]
sources: ["https://github.com/Ben216k/Chlorine/releases/tag/v1.1.1","https://github.com/Ben216k/Chlorine","https://github.com/Ben216k/kaihen/releases/tag/20261207.chlorine","https://github.com/ouncebrew/kaihen/pull/66"]
cover: "images/covers/news/chlorine-crash-reporter.svg"
coverAlt: "Chlorine — Diagnostica dei crash"
---

Il 9 dicembre Ben216k ha pubblicato Chlorine 1.1.1, uno strumento per sviluppatori che sostituisce il modulo di sistema creport e rende leggibili i rapporti di crash. Il report include backtrace, registri, moduli caricati e mappa della memoria; l'app homebrew permette di esportarlo sulla microSD. La release corregge letture troppo brevi e semplifica il log.

## Un requisito importante

Chlorine richiede il fork kaiHEN dell'autore, perché il caricamento di moduli nei programmi di sistema non è ancora una capacità generale della release ufficiale. La proposta upstream #66 è pertinente ma non equivale a una release. Il firmware numerico non è indicato nelle note.

## Rischi e limiti

Il progetto scrive nella cronologia errori della console e avverte esplicitamente del rischio di ban in caso di ritorno online. Non intercetta tutti i tipi di crash. È uno strumento per ricerca e sviluppo, non un nuovo exploit; nessun test indipendente è disponibile.
