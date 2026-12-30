---
slug: "sw2-webfile-manager"
title: "I file di Switch 2 si gestiscono dal browser con sw2-webfile-manager"
description: "La versione 0.3.0 scarica intere cartelle in ZIP direttamente dalla console, senza creare un archivio temporaneo."
date: "2026-12-29"
category: homebrew
projects: ["sw2-webfile-manager"]
sources: ["https://github.com/ItsNerisma/sw2-webfile-manager","https://github.com/ItsNerisma/sw2-webfile-manager/releases/tag/v0.1.0","https://github.com/ItsNerisma/sw2-webfile-manager/releases/tag/v0.2.1","https://github.com/ItsNerisma/sw2-webfile-manager/releases/tag/v0.2.0","https://github.com/ItsNerisma/sw2-webfile-manager/releases/tag/v0.3.0","https://github.com/ItsNerisma/sw2-webfile-manager/commit/4f2af2c25bf7e14e3c05c93eaf4311a6a0cd2883"]
cover: "images/covers/news/sw2-webfile-manager.svg"
coverAlt: "sw2-webfile-manager — File e salvataggi dal browser"
---

Un browser sulla rete di casa basta per sfogliare i file della console, trasferire cartelle e leggere i registri delle app. La versione 0.1.0 del 28 dicembre permette anche di modificare i file dei salvataggi.

## File e salvataggi dal browser

La memoria interna si può esplorare in sola lettura. Per i file modificabili sono disponibili operazioni multiple, fra cui spostamento e cancellazione. Prima di intervenire sui salvataggi conviene conservarne una copia separata.

## Requisiti e limiti

Il gestore richiede una versione recente di kaiHEN. Lo sviluppatore offre anche una pagina opzionale accessibile dalla HOME.

Il servizio non usa password né cifratura. Chi lo raggiunge sulla rete può leggere, cambiare o eliminare file. L’autore raccomanda di usarlo soltanto su reti fidate.

[Documentazione](https://github.com/ItsNerisma/sw2-webfile-manager) · [Versione 0.1.0](https://github.com/ItsNerisma/sw2-webfile-manager/releases/tag/v0.1.0)

## Aggiornamento del 29 dicembre 2026 — Le versioni 0.2.0 e 0.2.1 mostrano dove collegarsi

Dalla 0.2.0, quando il server è pronto, una notifica sullo schermo indica l’indirizzo e la porta da aprire nel browser. Se la porta abituale è occupata compare quella effettiva. L’avviso appare una sola volta all’avvio e non si aggiorna automaticamente quando si cambia rete.

Nella 0.2.1 la notifica può apparire insieme agli avvisi degli altri homebrew aggiornati grazie a sw2-notify-lib 0.2.0. La modifica riguarda il plugin. L’autore indica una build recente di kaiHEN e segnala che la vecchia 20261201.1 non è adatta.

[Fonte 1](https://github.com/ItsNerisma/sw2-webfile-manager/releases/tag/v0.2.1) · [Fonte 2](https://github.com/ItsNerisma/sw2-webfile-manager/releases/tag/v0.2.0)

## Aggiornamento del 30 dicembre 2026 — ZIP di intere cartelle

Dal 30 dicembre la 0.3.0 consente di scaricare intere cartelle, anche dalle aree in sola lettura, in un unico ZIP non compresso che conserva le sottocartelle. L'archivio viene prodotto durante il trasferimento, senza file temporaneo. Il limite è di 4096 elementi per ZIP e un solo download contemporaneo. Restano le restrizioni sui file sensibili; una copia dell'intera SD esclude la cartella Nintendo.

La release 0.3.0 delle 15:05 UTC elenca un NRO e un NSO. Nessun test indipendente; il servizio continua a non avere autenticazione o cifratura e va usato soltanto su reti fidate. Firmware minimo non indicato.

[Release 0.3.0](https://github.com/ItsNerisma/sw2-webfile-manager/releases/tag/v0.3.0) · [Modifiche ai sorgenti](https://github.com/ItsNerisma/sw2-webfile-manager/commit/4f2af2c25bf7e14e3c05c93eaf4311a6a0cd2883)
