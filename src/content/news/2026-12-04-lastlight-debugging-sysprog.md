---
slug: "lastlight-debugging-sysprog"
title: "Lastlight e kaiHEN sysprog: debugging dei programmi di sistema"
description: "Ben216k propone report di crash leggibili e un fork di kaiHEN che estende LayeredFS."
date: "2026-12-04"
category: modding
featured: true
projects: ["lastlight","kaihen-sysprog","kaihen"]
sources: ["https://github.com/Ben216k/Lastlight/releases/tag/v1.0.0","https://github.com/Ben216k/kaihen/releases/tag/20261201.1.sysprog","https://github.com/Ben216k/Lastlight/releases/tag/v1.1.0"]
cover: "images/covers/news/lastlight-debugging-sysprog.svg"
coverAlt: "Lastlight — Report di crash più completi"
---

Il 2 dicembre Ben216k ha pubblicato Lastlight 1.0.0 e la build separata kaiHEN 20261201.1.sysprog.

Lastlight sostituisce il componente creport e produce report non cifrati con registri, backtrace, moduli caricati e mappa della memoria. Per uno sviluppatore significa poter capire meglio dove un homebrew o una modifica si è bloccata. Non tutti i crash sono intercettabili.

Il fork sysprog estende LayeredFS ai programmi di sistema e alle applet. Non è una funzionalità della release ufficiale di kaiHEN e non conferisce nuovi privilegi kernel. I test sono dichiarati dall'autore; il firmware esatto della build non è stato accertato. L'intervento su programmi di sistema è particolarmente delicato e può compromettere stabilità e account.

## Aggiornamento del 7 dicembre: Lastlight 1.1.0

La release del 6 dicembre, disponibile come archivio ZIP, amplia i report con nomi dei thread, codici di errore più fedeli al comportamento di creport, registri in virgola mobile e SIMD, buffer IPC e messaggi finali dei processi. Quando il sistema lo richiede può includere anche uno screenshot. L'autore riferisce di aver intercettato errori dell'album e di HOME, ma non garantisce la cattura degli arresti fatali diretti.

L'app può mostrare errori che non compaiono nella cronologia delle impostazioni. Rimane necessario il fork kaiHEN sysprog basato sulla 20261201.1; il firmware preciso non è dichiarato. Il rischio di ban non è eliminato: i report non standard restano nella cronologia della console. Non è un nuovo exploit né una funzione destinata all'uso quotidiano.
