---
slug: "hermit-macos"
title: "Hermit: giochi Switch e Switch 2 nativi su Mac"
description: "Il progetto precedentemente chiamato switch2mac punta alla compilazione locale su Apple Silicon."
date: "2026-12-10"
category: porting
featured: false
projects: ["hermit"]
sources: ["https://github.com/azmasm/hermit/releases/tag/v0.5.1","https://github.com/azmasm/hermit","https://github.com/azmasm/hermit/commit/5680e663e91aa849bddfc4a48cfa6d5a629102b1","https://github.com/azmasm/hermit/commit/34db07d5d9dfcbc9d0e0304d7a74755d0cfad56f","https://github.com/azmasm/hermit/commit/3cec6f406d11b3c2002ac2a0076bb03b9be1f736","https://github.com/seedds/nxnative/commit/155bc624bb3b3dc403469f6ff36f8e63072e19c2"]
cover: "images/covers/news/hermit-macos.svg"
coverAlt: "Hermit — 0.5.1"
---

Hermit, precedentemente chiamato switch2mac, è un progetto per trasformare i propri dump in applicazioni macOS. Il codice ARM viene eseguito su Apple Silicon, mentre il runtime gestisce i servizi della console e traduce la grafica verso Metal.

L'interfaccia organizza la libreria e propone build diverse in base al Mac. La release 0.5.1 del 29 novembre migliora l'aggiornamento degli strumenti, chiarisce gli errori di installazione e permette di conservare i file intermedi di compilazione.

I fork switch2mac individuati rimandano allo stesso filone; non rappresentano automaticamente progetti indipendenti. La compatibilità varia per gioco e hardware e non è stata verificata indipendentemente. L'installer non dispone della firma Developer ID; verificare provenienza e integrità. Sono necessari dump propri e spazio disco consistente.

## Aggiornamento del 15 dicembre 2026

Il progetto nxnative documenta Jamboree TV su Mac, con 60 fps dichiarati dall'autore su M4 Pro. È un risultato sperimentale, non una garanzia di compatibilità generale.

## Aggiornamento del 20 dicembre 2026 — Un profilo per Assassin’s Creed Shadows

Hermit riconosce la versione Switch 2 di Assassin’s Creed Shadows grazie a un profilo derivato da nxnative. Il profilo identifica il gioco. Per stabilire se si riesce a completare una missione su Mac servono ancora prove in partita.

[Fonte originale](https://github.com/azmasm/hermit/commit/34db07d5d9dfcbc9d0e0304d7a74755d0cfad56f)

## Aggiornamento del 31 dicembre 2026 — Nuovo profilo Virtua Fighter 5

Hermit integra il profilo di nxnative per Virtua Fighter 5 R.E.V.O. World Stage 1.12 e usa lo stesso builder con la propria interfaccia. Il test dichiarato dall'autore di nxnative arriva al primo combattimento Arcade su Mac M6 con 16 GB. Non è una verifica indipendente di Hermit, né una nuova release autonoma del gioco.

[Fonte originale 1](https://github.com/azmasm/hermit/commit/3cec6f406d11b3c2002ac2a0076bb03b9be1f736) · [Fonte originale 2](https://github.com/seedds/nxnative/commit/155bc624bb3b3dc403469f6ff36f8e63072e19c2)
