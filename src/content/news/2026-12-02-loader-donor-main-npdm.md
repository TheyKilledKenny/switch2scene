---
slug: "loader-donor-main-npdm"
title: "Perché i game loader non avviano tutti i giochi? Il ruolo del donor e di main.npdm"
description: "Le due ricerche di Olmectron spiegano i vincoli dell'esecuzione tramite LayeredFS e le nuove possibilità dei salvataggi su SD."
date: "2026-12-02"
category: modding
featured: false
projects: ["nx2-flow","nx2-layered","kaihen","s2-loader"]
sources: ["https://gbatemp.net/threads/study-running-a-game-in-another-titles-place-on-switch-2-what-the-host-titles-main-npdm-decides-and-how-much-of-it-can-be-moved.687082/","https://gbatemp.net/threads/running-a-game-in-another-titles-place-on-switch-2-part-2-the-header-you-can-change-the-services-you-can-fake-and-saves-that-never-leave-the-card.687151/","https://github.com/Olmectron/nx2-layered/releases/tag/v0.3.3","https://github.com/Olmectron/nx2-flow/releases/tag/v0.6.4"]
---

Perché un gioco funziona con un determinato titolo ospitante e si blocca con un altro? Olmectron ha pubblicato due studi originali su GBAtemp che aiutano a comprendere cosa accade dietro ai launcher LayeredFS.

## Il titolo ospitante

Quando un gioco viene eseguito al posto di un titolo già installato, la console continua a riconoscere il processo come quello del titolo ospitante, o donor. Il suo file main.npdm contribuisce a determinare l'ambiente del processo: architettura, risorse e autorizzazioni.

Alcune caratteristiche non firmate possono essere adattate. I permessi firmati, invece, restano un vincolo. Per questo la compatibilità non dipende solamente dalla quantità di memoria o dalla presenza dei file originali del gioco.

## Servizi e salvataggi

La seconda ricerca descrive i progressi compiuti dal modulo service stand-in: alcuni servizi attesi dal gioco possono essere gestiti in modo alternativo e i salvataggi per account possono essere conservati sulla microSD. Si riduce così la necessità di scambiare i salvataggi del donor.

Le release più recenti di nx2-flow e nx2-layered estendono questa possibilità anche a titoli nativi Switch 2 compatibili. Il modulo non copre però i giochi a 32 bit e non separa tutti i tipi di salvataggio. La microSD non offre le stesse garanzie di scrittura del sistema di salvataggio interno.

## LayeredFS e relinking

LayeredFS cerca di far funzionare il gioco nell'ambiente del titolo ospitante, sostituendone contenuti e moduli. Il relinking segue un'altra strada: interviene sulle aspettative del programma all'interno di un runtime homebrew, con un diverso insieme di compromessi per servizi e grafica.

Le ricerche spiegano perché la scena stia esplorando entrambe le soluzioni. Non dimostrano un superamento generale delle restrizioni del kernel, né una compatibilità universale. Per approfondire i test specifici, consultate direttamente le due pubblicazioni dello sviluppatore.
