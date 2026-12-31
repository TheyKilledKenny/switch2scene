---
slug: "switch-discord-activity"
title: "Switch Discord Activity mostra su Discord a cosa stai giocando su Switch 2"
description: "Il port di Pyro1992 aggiorna lo stato Discord con il titolo e l’icona del gioco in corso. Il plugin funziona anche senza overlay."
date: "2026-12-20"
category: homebrew
projects: ["switch-discord-activity"]
sources: ["https://github.com/Pyro1992/switch-discord-activity-switch-2","https://github.com/Pyro1992/switch-discord-activity-switch-2/blob/main/README_SWITCH2.md","https://github.com/Pyro1992/switch-discord-activity-switch-2/commit/0a4f410dd1e2d34de90bdb59c6a585ba2e9c09e9","https://github.com/ppkantorski/libultrahand/tree/nx2-develop","https://www.reddit.com/r/switch2hacks/comments/1ypc92v/switch_2_kaihen_port_of_switchdiscordactivity/","https://github.com/Pyro1992/switch-discord-activity-switch-2/releases","https://gbatemp.net/threads/switch-2-kaihen-port-of-switch-discord-activity.687763/","https://github.com/Pyro1992/switch-discord-activity-switch-2/tree/v1.1.10-s2","https://github.com/Pyro1992/switch2-discord-activity/releases/tag/v1.1.10-s2.1","https://github.com/Pyro1992/switch2-discord-activity/commit/d44808ea176c46c1a528e3c4f92d0ec7e870160c","https://github.com/Pyro1992/switch2-discord-activity/commit/1c6c0de449b87e07a071a6f43fd5011df79f8097","https://github.com/Pyro1992/switch2-discord-activity/releases/tag/v1.1.10-s2.2","https://github.com/Pyro1992/switch2-discord-activity/releases/tag/v1.1.10-s2.3","https://github.com/kusan-reveur/kaihen-manager/commit/edae8967e284309e856b1b0b4a9e6199799b76d5","https://github.com/Pyro1992/switch2-discord-activity/pull/2","https://github.com/kusan-reveur/kaihen-manager/commit/4540de2ed1fe0162c2463b6208edc1ea475691b9"]
cover: "images/covers/news/switch-discord-activity.svg"
coverAlt: "Switch Discord Activity — Lo stato di gioco"
---

Se vuoi far sapere agli amici che hai iniziato una partita, puoi lasciare che sia la console ad aggiornare il tuo profilo. A differenza di OunceCord, che porta le conversazioni sulla console, **Switch Discord Activity** si occupa dello stato che gli altri vedono su Discord.

Pyro1992 ha adattato la versione 1.1.10 di saekaze. Il plugin lavora in background e l’app separata gestisce accesso con QR, impostazioni e diagnostica. Il 20 dicembre l’autore ha pubblicato le immagini del port.

## Requisiti e limiti

Switch 2 con kaiHEN e connessione Internet. Firmware preciso non dichiarato.

Il menu in sovrimpressione è sperimentale e richiede il ramo Switch 2 di Ultrahand. Il test è dell’autore. Prima di attivare la condivisione, considera che il titolo sarà visibile ai contatti secondo le impostazioni di Discord.

[Repository](https://github.com/Pyro1992/switch-discord-activity-switch-2) · [Fonte 1](https://github.com/Pyro1992/switch-discord-activity-switch-2/blob/main/README_SWITCH2.md) · [Fonte 2](https://github.com/Pyro1992/switch-discord-activity-switch-2/commit/0a4f410dd1e2d34de90bdb59c6a585ba2e9c09e9) · [Fonte 3](https://github.com/ppkantorski/libultrahand/tree/nx2-develop) · [Fonte 4](https://www.reddit.com/r/switch2hacks/comments/1ypc92v/switch_2_kaihen_port_of_switchdiscordactivity/)

## Aggiornamento del 21 dicembre 2026 — Il port per Switch 2 ha una versione dedicata

La versione **1.1.10-s2** del 20 dicembre distingue il port di Pyro1992 dal progetto originale per la prima Switch. Il plugin aggiorna lo stato Discord in background e l’app gestisce le preferenze. Per queste due funzioni si può fare a meno del menu in sovrimpressione, che resta sperimentale e richiede Ultrahand per Switch 2.

[Fonte originale](https://github.com/Pyro1992/switch-discord-activity-switch-2/releases) · [Fonte 2](https://gbatemp.net/threads/switch-2-kaihen-port-of-switch-discord-activity.687763/) · [Fonte 3](https://github.com/Pyro1992/switch-discord-activity-switch-2/tree/v1.1.10-s2)

## Aggiornamento del 30 dicembre 2026 — Meno sessioni occupate e nomi dei giochi più affidabili

La release v1.1.10-s2.1 del 23 dicembre corregge un arresto delle impostazioni di sistema liberando la sessione del servizio del registro di gioco dopo ogni richiesta. Due commit del 29 e 30 dicembre migliorano il recupero dei nomi e impediscono la scrittura dei token di sessione nel log; inoltre il servizio APM viene aperto solo per leggere lo stato dock, per evitare di esaurire le sessioni necessarie ad altri homebrew. Queste ultime correzioni sono nei sorgenti, non in una nuova release verificata. L'overlay richiede Ultrahand 2.7.0 e kaiHEN 1.0.0 o successivi; plugin e app possono funzionare senza overlay. La connessione Internet su console modificata comporta rischi per l'account, senza garanzia anti-ban.

[Fonte originale 1](https://github.com/Pyro1992/switch2-discord-activity/releases/tag/v1.1.10-s2.1) · [Fonte originale 2](https://github.com/Pyro1992/switch2-discord-activity/commit/d44808ea176c46c1a528e3c4f92d0ec7e870160c) · [Fonte originale 3](https://github.com/Pyro1992/switch2-discord-activity/commit/1c6c0de449b87e07a071a6f43fd5011df79f8097)

## Aggiornamento del 31 dicembre 2026 — Due release disponibili, ma attenzione allo stack del plugin

Le correzioni dei nomi e dei token sono effettivamente pubblicate nella s2.2 del 29 dicembre. La s2.3 del 30 dicembre, con ZIP disponibile, cambia soltanto il plugin e mira a evitare la chiusura immediata di altri homebrew liberando le sessioni APM. Tuttavia, l'autore di KaiHEN Manager riferisce che sulla propria console la s2.3 termina poco dopo l'avvio e che il ritorno alla s2.2 ha ripristinato il funzionamento. Nelle note del 30 dicembre attribuisce il problema allo stack iniziale di 8 KiB di kaiHEN 1.0.0, dopo un'analisi dei binari; non ha consultato un crash report. È una diagnosi di terzi, non una correzione pubblicata da Pyro1992. Non condividere i vecchi log, che possono contenere token di sessione.

[Fonte 1](https://github.com/Pyro1992/switch2-discord-activity/releases/tag/v1.1.10-s2.2) · [Fonte 2](https://github.com/Pyro1992/switch2-discord-activity/releases/tag/v1.1.10-s2.3) · [Fonte 3](https://github.com/kusan-reveur/kaihen-manager/commit/edae8967e284309e856b1b0b4a9e6199799b76d5)

## Aggiornamento del 31 dicembre 2026 — Una correzione in revisione

La PR #2 propone di aumentare lo stack del plugin per risolvere la chiusura della s2.3 su kaiHEN 1.0.0. L'autore della proposta dichiara che il plugin modificato rimane in esecuzione sulla propria console; non ha consultato un crash report. La PR è aperta, non integrata: non è una release corretta pubblicata.

[Proposta originale](https://github.com/Pyro1992/switch2-discord-activity/pull/2)
