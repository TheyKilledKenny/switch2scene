---
slug: "flipendo-nx2"
title: "Flipendo porta su Switch 2 il primo Harry Potter per PC"
description: "Il progetto riprende la versione per PC del 2001 di Harry Potter e la Pietra Filosofale. Lo sviluppatore ha provato il primo capitolo su Switch 2."
date: "2026-12-24"
category: porting
projects: ["flipendo-nx2"]
sources: ["https://github.com/cyberpunkych/hp1-nx2", "https://github.com/cyberpunkych/hp2-nx2", "https://github.com/cyberpunkych/hp1-nx2/commit/a1336b27f4d6b064d11822b7e23029c49db8f2e6"]
cover: "images/covers/news/flipendo-nx2.svg"
coverAlt: "Flipendo — Il primo capitolo per PC"
---

Il progetto riprende la versione per PC del 2001 di Harry Potter e la Pietra Filosofale. Lo sviluppatore ha provato il primo capitolo su Switch 2.

## Il primo capitolo per PC

Flipendo usa SurrealEngine per leggere i dati del gioco. Il port impiega Vulkan per la grafica e offre comandi tramite Joy-Con e touch. Il gioco conserva i progressi sulla console.

## Che cosa serve

Servono i dati della propria copia PC e un ambiente homebrew compatibile su Switch 2.

La Camera dei Segreti usa lo stesso motore, ma il test documentato sul port riguarda solo il primo episodio. Per il seguito è disponibile un port distinto, descritto sotto.

[Documentazione del progetto](https://github.com/cyberpunkych/hp1-nx2)

## Aggiornamento del 24 dicembre 2026 — Un progetto separato per il secondo capitolo

Il 24 dicembre cyberpunkych ha pubblicato i sorgenti di [Flipendo HP2 per Switch 2](/switch2scene/news/hp2-nx2/). La Camera dei Segreti richiede i dati del secondo gioco PC e ha un proprio eseguibile.

[Fonte 1](https://github.com/cyberpunkych/hp2-nx2)

## Aggiornamento del 25 dicembre 2026 — Dialoghi completi fino all’ultimo fotogramma audio

Una correzione del 24 dicembre evita che la fine delle battute venga tagliata nei file MPEG privi di spazio aggiuntivo dopo l’ultimo fotogramma audio. I log sulla microSD sono ora disattivati per impostazione iniziale. La modifica riguarda il primo episodio.

[Fonte 1](https://github.com/cyberpunkych/hp1-nx2/commit/a1336b27f4d6b064d11822b7e23029c49db8f2e6)
