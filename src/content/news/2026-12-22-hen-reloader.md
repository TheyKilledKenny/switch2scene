---
slug: "hen-reloader"
title: "Hen Reloader mostra quali plugin sono attivi e se kaiHEN può ripartire"
description: "La versione 1.1.0 descritta da FerreiraPablo controlla se l’ambiente in esecuzione supporta la ricarica senza riavviare la console."
date: "2026-12-22"
category: homebrew
projects: ["hen-reloader"]
sources: ["https://github.com/FerreiraPablo/kaihen-henreloader","https://github.com/FerreiraPablo/kaihen-henreloader/commit/109caea444dc8c5ec0b57547381675591043d2a5"]
cover: "images/covers/news/hen-reloader.svg"
coverAlt: "Hen Reloader — Ricarica dei plugin"
---

La versione 1.1.0 descritta da FerreiraPablo controlla se l’ambiente in esecuzione supporta la ricarica senza riavviare la console.

Il punto di partenza è la schermata di stato. Mostra la versione del protocollo, i plugin attivi e l’esito dell’ultimo tentativo. Quando l’ambiente è compatibile, il programma può ricaricare i componenti HEN e RO e riavviare i plugin.

Il progetto si distingue da kaiHEN Updater perché si concentra sulla ricarica dei componenti già presenti sulla scheda. Dopo l’operazione il menu homebrew va riaperto.

## Requisiti e limiti

Switch 2 con una build compatibile del ramo di SeanHeuc. Firmware esatto non dichiarato. La funzione richiede il protocollo 14. La documentazione non certifica che tutte le build di kaiHEN siano compatibili.

[Fonte originale](https://github.com/FerreiraPablo/kaihen-henreloader) · [Fonte 2](https://github.com/FerreiraPablo/kaihen-henreloader/commit/109caea444dc8c5ec0b57547381675591043d2a5)
