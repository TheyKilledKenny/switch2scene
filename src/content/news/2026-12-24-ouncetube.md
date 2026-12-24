---
slug: "ouncetube"
title: "OunceTube porta YouTube su Switch 2 con ricerca vocale e dirette"
description: "OunceTube riprende la versione per smart TV di YouTube e la adatta ai comandi di Switch 2. Il client è indipendente da Google e Nintendo."
date: "2026-12-24"
category: homebrew
projects: ["ouncetube"]
sources: ["https://github.com/nyathea/ouncetube", "https://github.com/nyathea/ouncetube/commit/a34dcf008ad8a6676c14223668335de71d447fbc", "https://github.com/nyathea/ouncetube/commit/fbcf30f9cb16f8da1f7733d0fbdef0b9ae396d78", "https://github.com/nyathea/ouncetube/commit/cea56b20804e5f3c2daa4d2aaf684a39286c96c8"]
cover: "images/covers/news/ouncetube.svg"
coverAlt: "OunceTube — Dal televisore alla modalità portatile"
---

OunceTube riprende la versione per smart TV di YouTube e la adatta ai comandi di Switch 2. Il client è indipendente da Google e Nintendo.

## Dal televisore alla modalità portatile

Secondo l’autore, il video cambia risoluzione anche durante la riproduzione quando si estrae la console dal dock. Con un televisore compatibile il client arriva a 4K a 30 fps in VP9. In portatile il limite indicato è 1080p. Sono disponibili le dirette e la tastiera della console per i commenti.

## Che cosa serve

Il progetto richiede una Switch 2 con kaiHEN. Per la ricerca vocale YouTube chiede il consenso a ricevere la registrazione del microfono.

L’autore segnala che alcuni video possono risultare incompatibili quando YouTube li distribuisce in un formato protetto. Le risoluzioni dichiarate dipendono anche dal flusso disponibile.

[Documentazione del progetto](https://github.com/nyathea/ouncetube)

## Aggiornamento del 24 dicembre 2026 — La versione 0.14 cambia il motore di esecuzione

La configurazione di compilazione attiva il JIT, che traduce il codice durante l’esecuzione. Per gli ambienti kaiHEN meno recenti resta prevista una variante senza JIT. La modifica riguarda il funzionamento del client e non dimostra un aumento della risoluzione o della frequenza dei video.

[Fonte 1](https://github.com/nyathea/ouncetube/commit/a34dcf008ad8a6676c14223668335de71d447fbc) · [Fonte 2](https://github.com/nyathea/ouncetube/commit/fbcf30f9cb16f8da1f7733d0fbdef0b9ae396d78)

## Aggiornamento del 24 dicembre 2026 — Riproduzione senza account

Il codice della 0.14.1 interviene sulla riproduzione in modalità ospite. La compilazione standard mantiene il JIT. La presenza della modifica nei sorgenti non certifica la disponibilità di un nuovo pacchetto.

[Fonte 1](https://github.com/nyathea/ouncetube/commit/cea56b20804e5f3c2daa4d2aaf684a39286c96c8)
