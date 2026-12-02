---
slug: "cheeky-nands-02-prodinfof"
title: "cheeky-nands 0.2 amplia il backup della memoria interna di Switch 2"
description: "La nuova release aggiunge l'esportazione dei file di PRODINFOF, senza dimostrare un ripristino completo da brick."
date: "2026-12-02"
category: homebrew
featured: false
projects: ["cheeky-nands","kaihen"]
sources: ["https://github.com/s8n/cheeky-nands/releases/tag/v0.2","https://github.com/s8n/cheeky-nands/commit/f98da50654ed0716a8b27fff6f817d3b3443adbe","https://github.com/s8n/cheeky-nands"]
---

cheeky-nands di s8n continua a evolversi. La release 0.2, pubblicata il 1° dicembre, aggiunge una possibilità di backup per PRODINFOF, la partizione 28 della memoria interna di Nintendo Switch 2. È disponibile il file NRO.

## 💾 Cosa cambia

La lettura raw di quella partizione è bloccata. La nuova versione accede invece ai file attraverso il filesystem montato. Il progetto documenta verifiche SHA-256 e la rimozione delle copie incomplete o fallite. Il montaggio è riportato come verificato su una console con kaiHEN.

Il risultato non equivale a una copia bit per bit della partizione. PRODINFOF contiene dati di calibrazione e informazioni specifiche della console: conservare eventuali backup in modo sicuro e non condividerli.

## Backup non significa recupero da brick

La possibilità di acquisire più dati è utile per la ricerca sulla conservazione della memoria interna, ma non dimostra che una console inutilizzabile possa essere ripristinata con questo strumento.

Il progetto richiede un ambiente homebrew compatibile. I backup completi di altre partizioni possono occupare centinaia di gigabyte e richiedere molto tempo; non tutte le partizioni sono accessibili. La release non introduce un nuovo exploit kernel o un bypass per firmware 23.5.0.
