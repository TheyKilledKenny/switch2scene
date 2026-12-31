---
slug: "sons-of-sparta-nx2"
title: "God of War: Sons of Sparta su Switch 2, nuove prove di frame generation"
description: "Il runner PS4 integra LSFG-VK nei sorgenti; la release 0.1.1 è già giocabile secondo l'autore."
date: "2026-12-30"
category: porting
projects: ["sons-of-sparta-nx2"]
sources: ["https://github.com/davidkalil10/Sons_of_Sparta_NX2","https://github.com/davidkalil10/Sons_of_Sparta_NX2/releases/tag/v0.1.1","https://github.com/davidkalil10/Sons_of_Sparta_NX2/commit/a805298a75f8886989d457c6e72fff28ae65094f","https://github.com/davidkalil10/Sons_of_Sparta_NX2/commit/3bc5926dc2d1b6dea7f8051fb9ac293ccd74a8a8"]
cover: "images/covers/news/sons-of-sparta-nx2.svg"
coverAlt: "Sons of Sparta NX2 — Runner PS4 e frame generation"
---

Il progetto sperimentale Sons of Sparta NX2 porta il gioco PS4 su Switch 2 usando l'architettura derivata da bloodborne-ounce. Nella release 0.1.1 del 10 dicembre lo sviluppatore dichiara di aver raggiunto combattimenti, audio e salvataggi su hardware reale. Il touchscreen emula il touchpad del controller PS4.

## Il nuovo lavoro del 30 dicembre

Il commit delle 07:59 italiane estende le istruzioni vettoriali gestite dal ricompilatore bbrecomp e integra LSFG-VK, con generazione opzionale di fotogrammi 2x e una libreria Lossless.dll fornita dall'utente. Si tratta di codice nuovo, non di una nuova release confermata. La generazione di fotogrammi intermedi non raddoppia la velocità della simulazione o della CPU.

Il README descrive ancora circa 20–25 FPS in gioco e 40 FPS nel menu per la versione precedente. Non sono disponibili misure comparative del nuovo commit. La traduzione x86-64 verso ARM64 avviene tramite JIT, con ricompilazione AOT ancora in sviluppo e renderer derivato da shadPS4 con OunceVK.

Il progetto richiede kaiHEN 20261201.1 o successivo e una copia propria del gioco PS4. Nessun nuovo firmware numerico verificato; la release 0.1.1 elenca un NRO, ma non abbiamo effettuato prove indipendenti.

[Repository](https://github.com/davidkalil10/Sons_of_Sparta_NX2) · [Release 0.1.1](https://github.com/davidkalil10/Sons_of_Sparta_NX2/releases/tag/v0.1.1) · [Commit del 30 dicembre](https://github.com/davidkalil10/Sons_of_Sparta_NX2/commit/a805298a75f8886989d457c6e72fff28ae65094f)

## Aggiornamento del 31 dicembre 2026

La generazione di fotogrammi LSFG 2x ora ha un interruttore nel launcher e nel menu durante il gioco. È disattivata per impostazione iniziale e richiede Lossless.dll fornita dall'utente. Il commit non dimostra un aumento delle prestazioni effettive né una nuova release binaria.

[Commit originale](https://github.com/davidkalil10/Sons_of_Sparta_NX2/commit/3bc5926dc2d1b6dea7f8051fb9ac293ccd74a8a8)
