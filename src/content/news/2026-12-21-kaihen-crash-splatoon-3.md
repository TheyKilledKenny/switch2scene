---
slug: "kaihen-crash-splatoon-3"
title: "kaiHEN, una correzione in prova per i crash di Splatoon 3 e Silksong"
description: "La proposta #80 affronta lo stesso problema in cinque giochi. In Splatoon 3 il blocco arrivava al caricamento della partita."
date: "2026-12-21"
category: modding
projects: ["kaihen"]
sources: ["https://github.com/ouncebrew/kaihen/pull/80","https://github.com/ouncebrew/kaihen","https://github.com/ouncebrew/kaihen/commit/e4006efc2264f46fea6f303a1cbeb8dc5441a316"]
cover: "images/covers/news/kaihen-crash-splatoon-3.svg"
coverAlt: "kaiHEN — Cinque giochi in prova"
---

La proposta #80 affronta lo stesso problema in cinque giochi. In Splatoon 3 il blocco arrivava al caricamento della partita.

In **Splatoon 3 versione 11.3.0** si arrivava fino al caricamento di una partita, poi il gioco si chiudeva. Nelle prove riportate da Ben216k il caricamento è andato a buon fine dopo la modifica. Per Hollow Knight e Hollow Knight Silksong in edizione Switch 2, il blocco si presentava già all’avvio. Anche questi due giochi hanno superato il punto critico.

## Che cosa cambia

Il problema emergeva quando alcuni giochi leggevano le informazioni sui moduli software caricati dalla console. La proposta corregge il modo in cui un modulo di kaiHEN presenta questi dati. Un secondo tester, Wolf, riferisce esiti positivi anche con Big Walk e Blue Prince.

## Stato delle verifiche

La pull request è aperta dal 21 dicembre. I test coprono l’avvio o il caricamento, senza verificare intere sessioni di gioco. La modifica non estende la compatibilità a nuovi firmware.

[Fonte originale](https://github.com/ouncebrew/kaihen/pull/80) · [Fonte 2](https://github.com/ouncebrew/kaihen)

## Aggiornamento del 29 dicembre 2026 — Correzione integrata nel ramo principale

La PR #80 è stata integrata in main alle 18:08 UTC. Il cambiamento adegua la struttura MOD0 del modulo attach al formato dei moduli di sistema, evitando che l’elenco dei moduli caricato da alcuni giochi legga offset non validi.

I test riportati nella PR indicano esito positivo su Splatoon 3 11.3.0, Hollow Knight e Silksong Switch 2 Edition, Big Walk e Blue Prince. Sono prove degli sviluppatori, non test indipendenti. L’integrazione del codice non equivale alla disponibilità di una nuova release stabile: verificare la versione effettivamente installata.

[PR integrata](https://github.com/ouncebrew/kaihen/pull/80) · [Commit di merge](https://github.com/ouncebrew/kaihen/commit/e4006efc2264f46fea6f303a1cbeb8dc5441a316)
