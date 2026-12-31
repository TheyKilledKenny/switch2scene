---
slug: "mkw-pit-stop"
title: "Mario Kart World: Pit Stop, la ricompilazione PS5 migliora le gare a quattro giocatori"
description: "Un nuovo intervento nel fork PS5 di mkw-recomp riduce il lavoro sul thread principale. Il test riguarda sei gare, non una nuova release."
date: "2026-12-29"
category: porting
projects: ["mkw-pit-stop"]
sources: ["https://github.com/exploitizm/mkw-pit-stop","https://github.com/exploitizm/mkw-pit-stop/releases/tag/ps5-0.5.0","https://github.com/exploitizm/mkw-pit-stop/commit/65e2709da772f51865b836f85ffe3c9540577662","https://github.com/exploitizm/mkw-pit-stop/commit/28954122c96301141005adee1edc2756a95f242e"]
cover: "images/covers/news/mkw-pit-stop.svg"
coverAlt: "Mario Kart World su PS5 — Pit Stop, nuovi test"
---

Mario Kart World: Pit Stop è un fork di mkw-recomp dedicato al port nativo su PS5 del gioco Switch 2. Il 29 dicembre exploitizm ha pubblicato nei sorgenti un intervento per ridurre il lavoro grafico sul thread principale del gioco.

## Le gare a quattro giocatori

Il nuovo codice sposta su un thread di supporto la copia di alcune mappe prodotte dalla GPU. L'autore riporta sei gare a quattro giocatori con la versione 1.9.0 del gioco: il tempo di copia sul thread principale scende da 1,43 a 0,35 ms per frame, con una riduzione media del tempo di frame di circa 0,92 ms. Non sono stati misurati uno, due o tre giocatori. Non si tratta di un incremento garantito degli FPS.

## La release disponibile

La 0.5.0 risale al 10 dicembre e aggiunge il supporto al gioco 1.9.0, oltre alle versioni 1.0.0 e 1.8.0. Include funzioni del DualSense, come feedback aptico e grilletti adattivi, gestione mod, backup dei salvataggi e notifiche dei trofei. La modifica del 29 dicembre non è ancora una nuova release verificata.

Richiede una PS5 compatibile e modificata e una copia propria del gioco. Il firmware PS5 preciso non è stato verificato, nessun dato di gioco è incluso e non abbiamo effettuato prove indipendenti.

[Repository](https://github.com/exploitizm/mkw-pit-stop) · [Release 0.5.0](https://github.com/exploitizm/mkw-pit-stop/releases/tag/ps5-0.5.0) · [Commit del 29 dicembre](https://github.com/exploitizm/mkw-pit-stop/commit/65e2709da772f51865b836f85ffe3c9540577662)

## Aggiornamento del 31 dicembre 2026 — Correzione del crash Local Wireless nella 1.9.0

La PR #129, integrata il 30 dicembre, aggiunge al runtime PS5 la gestione della chiamata SetProtocol richiesta dal gioco 1.9.0 dopo l'inizializzazione della comunicazione locale. Il progetto attribuisce a quella chiamata mancante il crash. Si tratta di codice integrato, non di una nuova release verificata; non dimostra l'interoperabilità con console Nintendo o il funzionamento di tutte le modalità multiplayer.

[Fonte 1](https://github.com/exploitizm/mkw-pit-stop/commit/28954122c96301141005adee1edc2756a95f242e)
