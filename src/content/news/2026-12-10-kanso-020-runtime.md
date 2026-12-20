---
slug: "kanso-020-runtime"
title: "Kanso 0.2.0: un runtime senza titolo host"
description: "Il launcher Rust introduce avvio diretto e traduzione NVN verso Vulkan. I risultati sui giochi Switch 2 restano contrastanti."
date: "2026-12-10"
category: loaders
featured: false
projects: ["kanso"]
sources: ["https://github.com/v0lumehi/kanso/releases/tag/v0.2.0","https://github.com/v0lumehi/kanso/blob/v0.2.0/docs/compatibility.md","https://github.com/v0lumehi/kanso/blob/main/docs/compatibility.md","https://github.com/v0lumehi/kanso/releases/tag/v0.2.3","https://github.com/v0lumehi/kanso/releases/tag/v0.2.4","https://github.com/v0lumehi/kanso/releases/tag/v0.2.5","https://github.com/v0lumehi/kanso/releases/tag/v0.2.6","https://github.com/v0lumehi/kanso/releases/tag/v0.2.7","https://github.com/v0lumehi/kanso/releases/tag/v0.2.8","https://github.com/v0lumehi/kanso/releases/tag/v0.2.20","https://github.com/v0lumehi/kanso/releases/tag/v0.2.27","https://github.com/v0lumehi/kanso/releases/tag/v0.2.30","https://github.com/v0lumehi/kanso/releases/tag/v0.2.31","https://github.com/v0lumehi/kanso/releases/tag/v0.2.32","https://github.com/v0lumehi/kanso/releases/tag/v0.2.33"]
cover: "images/covers/news/kanso-020-runtime.svg"
coverAlt: "Kanso 0.2.0 — Runtime diretto"
---

La release 0.2.0 del 10 dicembre cambia l'architettura di Kanso: il nuovo runtime avvia i giochi estratti direttamente dal launcher, senza titolo host e senza LayeredFS. Richiede comunque un ambiente homebrew kaiHEN già funzionante: non è un nuovo exploit.

Il progetto descrive un approccio simile a un livello di compatibilità: il codice del gioco usa il proprio SDK, mentre il runtime gestisce richieste di sistema e servizi e traduce NVN della prima Switch verso Vulkan. I video sfruttano il decoder hardware della console. Sono previsti DLC, salvataggi su SD e mod; il companion installa il driver Vulkan dedicato e prepara i pacchetti shader dei giochi Switch 1.

## Compatibilità: due fonti ufficiali non concordano

Le note della release elencano quattro titoli Switch 2 come giocabili, ma la tabella di compatibilità al tag v0.2.0 li classifica tutti come semplici avvii: Mario Kart World e Zelda senza immagine, Wonder con arresto durante l'avvio e Fire Emblem senza immagine dopo cinque minuti. Per prudenza non li consideriamo giocabili.

La stessa tabella riporta Celeste, Pokémon Diamante Lucente e Super Mario Galaxy come giocabili; Octopath Traveler II raggiunge il gameplay e Smash Ultimate si ferma dopo l'avvio del combattimento. Sono risultati dichiarati dal progetto, non test indipendenti.

La release include menu, loader e companion per Windows, Linux e macOS. Firmware numerico non specificato nella release; non prova supporto a 23.6.0. Usare dump propri e conservare backup dei salvataggi.

## Aggiornamento del 12 dicembre — compatibilità rivista

La tabella corrente del repository, ancora riferita alla versione 0.2.0, classifica ora Mario Kart World, Super Mario Bros. Wonder – Nintendo Switch 2 Edition, Zelda Tears of the Kingdom – Nintendo Switch 2 Edition e Fire Emblem Fortune's Weave come Playable. La precedente tabella al tag riportava invece semplici avvii. La revisione allinea la documentazione alle note di release, ma non aggiunge misurazioni dettagliate per questi quattro titoli. Non costituisce una nuova release né una verifica indipendente della giocabilità. [Tabella corrente](https://github.com/v0lumehi/kanso/blob/main/docs/compatibility.md).

## Aggiornamento del 13 dicembre 2026

La release 0.2.3 del 10 dicembre corregge il rilevamento dei titoli host Switch 2 nella modalità LayeredFS opzionale introdotta in 0.2.2, anche quando il servizio filesystem non riesce a leggere il metadato NPDM. Non estende la compatibilità firmware e non costituisce una nuova prova di funzionamento dei giochi.

[Release 0.2.3](https://github.com/v0lumehi/kanso/releases/tag/v0.2.3).

## Aggiornamento del 13 dicembre — 0.2.4 e 0.2.5

Le due release del 13 dicembre dichiarano progressi nei giochi Switch 1: la 0.2.4 porta Super Smash Bros. Ultimate a 60 FPS stabili e corregge la sovraesposizione del castello di Dracula; la 0.2.5 porta Octopath Traveler II a 30 FPS fissi, correggendo cubemap, caching e margine di memoria. Sono risultati degli sviluppatori, non test indipendenti; la tabella di compatibilità non li conferma ancora autonomamente. Nessuna estensione firmware annunciata.

- [Release 0.2.4](https://github.com/v0lumehi/kanso/releases/tag/v0.2.4)
- [Release 0.2.5](https://github.com/v0lumehi/kanso/releases/tag/v0.2.5)

## Aggiornamento del 13 dicembre — 0.2.6–0.2.8

Le tre release del 13 dicembre correggono l'avvio di Ori and the Will of the Wisps (48–60 FPS dichiarati), la decodifica hardware H.264 e una perdita di memoria del runtime. Per Castlevania: Belmont’s Curse l'autore riferisce filmati corretti e gameplay del primo livello. La 0.2.8 amplia la memoria disponibile per le allocazioni grafiche; il primo capitolo di Celeste è dichiarato a 60 FPS. Sono test del progetto su Switch 2, non verifiche indipendenti né una garanzia per l'intero gioco. Nessuna nuova compatibilità firmware annunciata; i singoli asset non sono stati verificati.

- [Release 0.2.6](https://github.com/v0lumehi/kanso/releases/tag/v0.2.6)
- [Release 0.2.7](https://github.com/v0lumehi/kanso/releases/tag/v0.2.7)
- [Release 0.2.8](https://github.com/v0lumehi/kanso/releases/tag/v0.2.8)

## Aggiornamento del 14 dicembre 2026 — companion 0.2.20

La release pubblica contiene soltanto i pacchetti companion per Windows e Linux x86_64. Il changelog rimanda al confronto tra tag; non è una conferma di nuove funzionalità del runtime sulla console.

## Aggiornamento del 16 dicembre 2026

È disponibile la release 0.2.27; non è accertato che includa un nuovo runtime NRO.

## Aggiornamento del 17 dicembre 2026

La 0.2.30 ottimizza CPU e Vulkan, cache asincrona e upscaling adattivo. L'autore dichiara 60 FPS in Inkwater Marsh di Ori e 30 FPS nel test Pokémon Sword, non risultati universali.

## Aggiornamento del 17 dicembre 2026

La 0.2.31 introduce upscaling neurale 2x, cambio dock/portatile senza riavvio, gestione dinamica Joy-Con e mod per gioco. Le misure di 2,3 ms in Hades e 4,1 ms in Luminescent Platinum sono dichiarazioni dell'autore.

## Aggiornamento del 18 dicembre 2026

La release del 17 dicembre introduce compilazione asincrona delle pipeline Vulkan su due worker Cortex-A78C, riducendo i blocchi a freddo; alcuni draw possono essere saltati temporaneamente. Amplia gli stati dinamici e corregge il packaging degli shader. Nessun nuovo supporto firmware dimostrato.

[Fonte originale](https://github.com/v0lumehi/kanso/releases/tag/v0.2.32).

## Aggiornamento del 20 dicembre 2026 — Mario Kart 8 Deluxe diventa giocabile secondo l’autore

Nelle note della **0.2.33**, pubblicata il 19 dicembre, lo sviluppatore riporta circa **60 FPS** su Mario Kart Stadium e Sunshine Airport. Su DS Wario Stadium, però, la pista resta nera dietro gli indicatori di gara. Chi prova Kanso può quindi ottenere risultati diversi già cambiando circuito. La versione include anche correzioni video e ottimizzazioni delle code Vulkan.

[Fonte originale](https://github.com/v0lumehi/kanso/releases/tag/v0.2.33)
