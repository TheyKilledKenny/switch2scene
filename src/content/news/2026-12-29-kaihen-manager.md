---
slug: "kaihen-manager"
title: "KaiHEN Manager 2.3.0 gestisce versioni, backup e plugin direttamente su Switch 2"
description: "Il fork indipendente di kaiHEN Updater introduce un'interfaccia per scegliere le versioni di kaiHEN e gestire i plugin. La nuova schermata non è ancora stata provata sulla console."
date: "2026-12-29"
category: homebrew
projects: ["kaihen-manager","kaihen-updater"]
sources: ["https://github.com/kusan-reveur/kaihen-manager","https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.3.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.2.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.1.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.0.0"]
cover: "images/covers/news/kaihen-manager.svg"
coverAlt: "KaiHEN Manager 2.3.0 — Versioni, backup e plugin"
---

Il 29 dicembre kusan-reveur ha pubblicato KaiHEN Manager 2.3.0, un fork indipendente di kaiHEN Updater di ouncebrew. Il progetto amplia il semplice aggiornamento di kaiHEN con la scelta delle versioni e dei fork, il ripristino delle copie precedenti e una schermata dedicata ai plugin. Su GitHub è disponibile il file `kaihen-manager.nro`.

## Un centro di gestione per kaiHEN

Il programma mostra le note di release prima dell'installazione e conserva copie dei file di kaiHEN. La ricarica senza riavvio è disponibile soltanto quando entrambe le versioni coinvolte supportano l'hot reload. Il gestore legge inoltre la blacklist locale per informare l'utente sulle restrizioni già presenti: non la modifica.

Con la 2.1.0 e la 2.2.0 è arrivata la gestione dei plugin, con avvio, arresto, riavvio e controllo dell'avvio automatico a seconda della build di kaiHEN. Le note indicano che la release ufficiale 20261201.1 non offre i comandi di avvio e arresto a caldo. La 2.3.0 mostra anche il numero di versione dei plugin che lo dichiarano, ma non ne ricerca automaticamente gli aggiornamenti.

## Beta, non un nuovo jailbreak

Switch 2 con kaiHEN e hbmenu già funzionanti. Firmware di riferimento della scena: 23.0.1; il README non indica un firmware numerico testato per questo programma. Nessun supporto dimostrato per 23.5.0 o 23.6.0. Software beta: l'autore riferisce che la 2.0.0 funziona sulla propria console; la schermata plugin delle versioni successive non è stata verificata su hardware. Rischi di brick, ban e perdita di dati; i backup interni non comprendono i plugin. Il README segnala inoltre che Ultrahand richiede kaiHEN 1.0.0, non ancora pubblicato: la presenza di una voce nel menu non dimostra che l'overlay sia utilizzabile. Non abbiamo effettuato test indipendenti su console. Conservare una copia separata della microSD prima di modificare i file.

[Release 2.3.0](https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.3.0) · [Documentazione](https://github.com/kusan-reveur/kaihen-manager)
