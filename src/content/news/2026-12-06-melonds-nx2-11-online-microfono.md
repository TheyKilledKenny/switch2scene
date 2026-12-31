---
slug: "melonds-nx2-11-online-microfono"
title: "melonDS NX2 1.1: online e microfono per i giochi Nintendo DS"
description: "Il porting aggiunge server WFC alternativi, microfono anche in dock e ROM ZIP; multiplayer locale ancora assente."
date: "2026-12-06"
category: emulatori
featured: true
projects: ["melonds-nx2"]
sources: ["https://github.com/Clutch0011/melonDS-NX2/releases/tag/v1.1","https://github.com/Clutch0011/melonDS-NX2/releases/tag/v2.0","https://github.com/Clutch0011/melonDS-NX2","https://github.com/Clutch0011/melonDS-NX2/releases/tag/v3.0","https://github.com/kiv9393/melonDS-NX2","https://github.com/Clutch0011/melonDS-NX2/commit/04015e9b802aa91c6dde4dbdbb4a2e827c3cd8eb","https://github.com/Clutch0011/melonDS-NX2/commit/42f1bf014a96fa8483c68ad0a1aacdbc7a74ea84","https://github.com/Clutch0011/melonDS-NX2/commit/37bd0ae68bc8f6908ce45c48669f84b7a5a38766","https://github.com/Clutch0011/melonDS-NX2/commit/2a2f88c100342b521a9494cc7432e929a6c1324c","https://github.com/Clutch0011/melonDS-NX2/commit/a827157b44bb6167ba1a15ee563c8aa2e419f7f8","https://github.com/Clutch0011/melonDS-NX2/releases/tag/v4.1","https://github.com/Clutch0011/melonDS-NX2/commit/14ea456ea82e526f73a1bff481065c813c8e1511","https://github.com/Clutch0011/melonDS-NX2/commit/a0fe1e29b12177e1e4fb362cef73d2ead087a395","https://github.com/Clutch0011/melonDS-NX2/commit/0928586bf00f38ef78123cea63ed4e712ec8e686","https://github.com/Clutch0011/melonDS-NX2/commit/7aa8029578d22e23ef303d2532e66a12444d31df","https://github.com/Clutch0011/melonDS-NX2/commit/381cf571e585a3986a9285d328cf5fe32159d616","https://github.com/Clutch0011/melonDS-NX2/releases/tag/v5.0","https://github.com/Clutch0011/melonDS-NX2/commit/6be9de12f83caffa450bbccac66dbe0c447c37f2","https://github.com/Clutch0011/melonDS-NX2/commit/936c14dd616dd3820079cf1456ae02ebdff7c158","https://github.com/Clutch0011/melonDS-NX2/commit/76864b42305214924bc1369c5f1de0387d6da2bb"]
cover: "images/covers/news/melonds-nx2-11-online-microfono.svg"
coverAlt: "melonDS NX2 1.1 — Online WFC, microfono e ZIP"
---

Il 4 dicembre Clutch0011 ha pubblicato melonDS NX2 1.1, un aggiornamento del porting nativo per Switch 2 che amplia le funzioni del Nintendo DS emulato.

## Online e microfono

I giochi possono collegarsi ai server sostitutivi Nintendo WFC attraverso la connessione Internet della console. Non è il ritorno del servizio ufficiale Nintendo e non introduce il multiplayer locale: il gioco via LAN resta in programma. In modalità DSi la connessione potrebbe non funzionare.

Il microfono della console ora viene utilizzato dai giochi anche in dock. Per simulare un soffio prolungato, che il filtro del microfono potrebbe attenuare, è disponibile il click dello stick sinistro.

## Libreria e compatibilità

Le ROM ZIP vengono riconosciute direttamente, anche con più giochi nello stesso archivio. La release corregge inoltre la persistenza delle impostazioni firmware e WFC e modifica il comportamento dei pulsanti quando si ruotano gli schermi.

Serve un ambiente kaiHEN funzionante. La build usa libkaihen 20261117.1; il firmware 23.0.1 è il riferimento documentato per la beta precedente, non una nuova matrice di compatibilità. La modalità DSi resta sperimentale e richiede i relativi dump; lo slot GBA non è supportato. Conservate copie dei salvataggi prima di aggiornare.

## Aggiornamento del 12 dicembre 2026

La versione 2.0 del 12 dicembre aggiunge lo slot GBA e accessori DS emulati, tra cui Rumble Pak, Memory Expansion Pak, sensore solare e Guitar Grip. Migliora il rendering OpenGL 2D e introduce un indicatore fast-forward. L'autore dichiara test su hardware 23.0.1, in dock e portatile. DSi sperimentale; sessioni online complete e multiplayer LAN non confermati.

[Release e download](https://github.com/Clutch0011/melonDS-NX2/releases/tag/v2.0).

## Aggiornamento del 18 dicembre 2026

Il README indica la versione 3.0, basata sul commit upstream 068ef390 del 10 dicembre. L'autore riferisce test su Switch 2 firmware 23.0.1 in dock e portatile, con Pokémon Black a piena velocità. JIT libounce senza fastmem, OpenGL via Zink fino a 4× e modalità DSi sperimentale. La modalità DSi richiede ancora cautela.

[Fonte](https://github.com/Clutch0011/melonDS-NX2).

## Aggiornamento del 19 dicembre 2026

Il 13 dicembre Clutch0011 ha pubblicato **melonDS NX2 3.0** con il file NRO. Ruotando la console, immagine, comandi tattili e menu seguono l’orientamento. In verticale ciascuno dei due schermi DS sfrutta tutta la larghezza disponibile. La mappatura dei pulsanti si può personalizzare per gioco. La release corregge inoltre un problema Wi-Fi. Il fork di kiv9393 riporta la stessa versione nel README, senza una release propria verificata.

## Aggiornamento del 21 dicembre 2026 — Lo scorrimento delle liste diventa più fluido

Il 20 dicembre è stata integrata una modifica ai menu tattili. Dopo aver trascinato un elenco e sollevato il dito, la lista continua a scorrere e rallenta gradualmente. È una modifica ai sorgenti successiva alla 3.0. Non cambia la velocità di emulazione dei giochi.

[Fonte originale](https://github.com/Clutch0011/melonDS-NX2/commit/04015e9b802aa91c6dde4dbdbb4a2e827c3cd8eb)

## Aggiornamento del 24 dicembre 2026 — Bordi più puliti in Pokémon Diamante e SoulSilver

Aumentando la risoluzione oltre quella originale, il renderer OpenGL poteva allargare le fessure fra i poligoni. Il codice del 23 dicembre corregge il difetto e lascia i contorni disattivati per impostazione iniziale. Le modifiche sono nel sorgente, in attesa di una nuova distribuzione verificata.

[Fonte 1](https://github.com/Clutch0011/melonDS-NX2/commit/42f1bf014a96fa8483c68ad0a1aacdbc7a74ea84) · [Fonte 2](https://github.com/Clutch0011/melonDS-NX2/commit/37bd0ae68bc8f6908ce45c48669f84b7a5a38766)

## Aggiornamento del 27 dicembre 2026 — Le icone animate del DSi arrivano nella libreria

La 4.1 di melonDS NX2 mostra le animazioni dei giochi compatibili con DSi nella lista, nella scheda dei dettagli e nel menu durante la partita. I dati delle icone vengono letti in background e conservati per gli accessi successivi. La modifica del 26 dicembre riguarda l’interfaccia. Non dimostra cambiamenti nella compatibilità dei giochi.

[Fonte 1](https://github.com/Clutch0011/melonDS-NX2/commit/2a2f88c100342b521a9494cc7432e929a6c1324c) · [Fonte 2](https://github.com/Clutch0011/melonDS-NX2/commit/a827157b44bb6167ba1a15ee563c8aa2e419f7f8)

## Aggiornamento del 27 dicembre 2026 — Versione 4.1

È disponibile l’eseguibile della 4.1 con le icone animate dei titoli DSi.

[Versione 4.1 su GitHub, 26 dicembre 2026](https://github.com/Clutch0011/melonDS-NX2/releases/tag/v4.1)

## Aggiornamento del 27 dicembre 2026 — Salvataggi interrotti e ripresa della partita

Il 26 dicembre gli sviluppatori hanno corretto la gestione di un salvataggio rimasto incompleto durante la scrittura. Il programma cerca di preservare i dati disponibili anche quando la lettura del file fallisce.

Una seconda correzione ripristina la disposizione della memoria condivisa quando si carica uno stato dell’emulatore. Le modifiche sono successive alla pubblicazione della 4.1. Non è confermato che siano incluse nel pacchetto di quella versione.

[Fonte 1](https://github.com/Clutch0011/melonDS-NX2/commit/14ea456ea82e526f73a1bff481065c813c8e1511) · [Fonte 2](https://github.com/Clutch0011/melonDS-NX2/commit/a0fe1e29b12177e1e4fb362cef73d2ead087a395)

## Aggiornamento del 28 dicembre 2026 — Gli obiettivi si consultano prima di avviare il gioco

Nei sorgenti del 28 dicembre si possono consultare gli obiettivi dalla lista dei giochi e dai titoli recenti. I dati locali sono visibili subito mentre il programma aggiorna le informazioni dal server.

Altre modifiche estendono le tastiere disponibili e chiariscono quale partita verrà ripresa. Questi interventi sono successivi alla release 4.1 e non risultano distribuiti in un nuovo pacchetto.

[Fonte 1](https://github.com/Clutch0011/melonDS-NX2/commit/0928586bf00f38ef78123cea63ed4e712ec8e686) · [Fonte 2](https://github.com/Clutch0011/melonDS-NX2/commit/7aa8029578d22e23ef303d2532e66a12444d31df) · [Fonte 3](https://github.com/Clutch0011/melonDS-NX2/commit/381cf571e585a3986a9285d328cf5fe32159d616)

## Aggiornamento del 29 dicembre 2026 — melonDS NX2 5.0: aggiornamenti integrati e RetroAchievements

La release 5.0 del 29 dicembre (14:48 UTC) introduce gli aggiornamenti dall'app: il controllo su GitHub può essere disattivato, l'installazione richiede conferma e la versione precedente viene conservata fino al corretto avvio della nuova. RetroAchievements è disponibile in modalità casual nei giochi DS, con notifiche, progressi e sincronizzazione successiva per gli obiettivi ottenuti offline dopo un primo avvio connesso. Non sono supportati modalità hardcore, classifiche o DSi; le ROM non riconosciute dal servizio non offrono obiettivi. Il core upstream resta quello della 4.1. Il file NRO è presente nella release, ma non abbiamo effettuato prove indipendenti.

[Release 5.0](https://github.com/Clutch0011/melonDS-NX2/releases/tag/v5.0) · [Correzione riconoscimento delle versioni dei giochi](https://github.com/Clutch0011/melonDS-NX2/commit/936c14dd616dd3820079cf1456ae02ebdff7c158).

## Aggiornamento del 31 dicembre 2026

Il nuovo commit ottimizza la ricerca del prossimo evento dello scheduler e il clipping dei poligoni, prendendo spunto da WatermelonDS. L'obiettivo è ridurre il lavoro della CPU senza cambiare il risultato dell'emulazione. Sono modifiche ai sorgenti successive alla 5.0, non una nuova release verificata.

[Commit originale](https://github.com/Clutch0011/melonDS-NX2/commit/76864b42305214924bc1369c5f1de0387d6da2bb)
