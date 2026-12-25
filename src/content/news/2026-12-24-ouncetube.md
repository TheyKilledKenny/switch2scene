---
slug: "ouncetube"
title: "OunceTube porta YouTube su Switch 2 con ricerca vocale e dirette"
description: "OunceTube riprende la versione per smart TV di YouTube e la adatta ai comandi di Switch 2. Il client è indipendente da Google e Nintendo."
date: "2026-12-24"
category: homebrew
projects: ["ouncetube"]
sources: ["https://github.com/nyathea/ouncetube", "https://github.com/nyathea/ouncetube/commit/a34dcf008ad8a6676c14223668335de71d447fbc", "https://github.com/nyathea/ouncetube/commit/fbcf30f9cb16f8da1f7733d0fbdef0b9ae396d78", "https://github.com/nyathea/ouncetube/commit/cea56b20804e5f3c2daa4d2aaf684a39286c96c8", "https://github.com/nyathea/ouncetube/commit/37a8494e95efb64dafda2a583860c3f0e0bd207d", "https://github.com/nyathea/ouncetube/commit/ae40d97d5fa54043d721373c70d32e546d7a34f8", "https://github.com/nyathea/ouncetube/commit/59807cf50979f3cd3020ac922b4469889a1f736f", "https://github.com/nyathea/ouncetube/commit/a837a4d4111a3747b9791007a063880c4160a0ec", "https://github.com/nyathea/ouncetube/commit/645f7f375c1c1c3dfe4be015fe750f4a131fb085", "https://github.com/nyathea/ouncetube/commit/4c0522ab59509629912e16a38f8ef0678eeb0989", "https://github.com/nyathea/ouncetube/commit/355e091e8801f8cbef4b02e95d290598c3c9a10e"]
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

## Aggiornamento del 25 dicembre 2026 — Comandi video e tastiera dei commenti

Con i video correlati nascosti, la freccia verso il basso non fa più sparire i comandi di riproduzione. La barra di avanzamento e i pulsanti restano in basso. Nella schermata dei commenti la tastiera a schermo si trova subito prima del comando vocale, anche durante una modifica. Queste correzioni seguono il passaggio alla 0.15.0 nei sorgenti.

[Fonte 1](https://github.com/nyathea/ouncetube/commit/37a8494e95efb64dafda2a583860c3f0e0bd207d) · [Fonte 2](https://github.com/nyathea/ouncetube/commit/ae40d97d5fa54043d721373c70d32e546d7a34f8) · [Fonte 3](https://github.com/nyathea/ouncetube/commit/59807cf50979f3cd3020ac922b4469889a1f736f) · [Fonte 4](https://github.com/nyathea/ouncetube/commit/a837a4d4111a3747b9791007a063880c4160a0ec) · [Fonte 5](https://github.com/nyathea/ouncetube/commit/645f7f375c1c1c3dfe4be015fe750f4a131fb085)

## Aggiornamento del 25 dicembre 2026 — Arrivano i 120 Hz nel codice della 0.15.2

Il progetto ha aggiunto la gestione dei 120 Hz. Il valore indica quante volte al secondo lo schermo può aggiornarsi. Un video a 60 fps mantiene i suoi 60 fotogrammi distinti anche su un display a 120 Hz. La modifica è visibile nei sorgenti, mentre resta da verificare la disponibilità del pacchetto aggiornato.

[Fonte 1](https://github.com/nyathea/ouncetube/commit/4c0522ab59509629912e16a38f8ef0678eeb0989) · [Fonte 2](https://github.com/nyathea/ouncetube/commit/355e091e8801f8cbef4b02e95d290598c3c9a10e)
