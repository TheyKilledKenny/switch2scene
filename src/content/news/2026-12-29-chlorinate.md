---
slug: "chlorinate"
title: "Chlorinate porta la cronologia degli errori di Switch 2 sulla microSD"
description: "Il plugin di Ben216k sposta sulla microSD la registrazione degli errori mentre è attivo kaiHEN. Può inoltre estrarre i rapporti di arresto prodotti da Chlorine, così da trovarli più facilmente sulla scheda."
date: "2026-12-29"
category: homebrew
projects: ["chlorinate"]
sources: ["https://github.com/Ben216k/Chlorinate","https://github.com/Ben216k/Chlorinate/releases/tag/v1.0.0","https://github.com/ouncebrew/hpak-repo/commit/2225e6981190cfc0120f163360378e952da98a40"]
cover: "images/covers/news/chlorinate.svg"
coverAlt: "Chlorinate — I rapporti di errore sulla scheda"
---

Il plugin di Ben216k sposta sulla microSD la registrazione degli errori mentre è attivo kaiHEN. Può inoltre estrarre i rapporti di arresto prodotti da Chlorine, così da trovarli più facilmente sulla scheda.

## I rapporti di errore sulla scheda

Chlorine raccoglie i dettagli del crash. Chlorinate si occupa di dove vengono scritti e di come recuperarli. La presenza di uno dei due componenti non garantisce che tutte le funzioni dell’altro siano attive.

## Requisiti e limiti

Per la deviazione della cronologia, la documentazione della 1.0.0 indica la variante exFAT del firmware 23.0.1 e almeno 128 MB liberi. Per estrarre i rapporti serve anche un componente compatibile che li generi.

Senza i requisiti per la deviazione, gli errori continuano a essere registrati nella memoria interna. Prima di condividere un rapporto è importante controllare se contiene informazioni personali.

[Documentazione](https://github.com/Ben216k/Chlorinate) · [Versione 1.0.0](https://github.com/Ben216k/Chlorinate/releases/tag/v1.0.0)

## Aggiornamento del 31 dicembre 2026 — Disponibile nel catalogo hpak

Il merge del 31 dicembre inserisce Chlorinate 1.0.0 nel catalogo hpak insieme a Chlorine. Il manifesto richiede kaiHEN 1.0.0 o successivo; il reindirizzamento degli errori richiede la variante exFAT del firmware 23.0.1. La presenza nel catalogo non dimostra protezione dai ban né un nuovo test hardware; i log possono contenere dati personali.

[Fonte originale](https://github.com/ouncebrew/hpak-repo/commit/2225e6981190cfc0120f163360378e952da98a40)
