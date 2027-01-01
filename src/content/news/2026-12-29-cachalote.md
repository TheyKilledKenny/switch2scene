---
slug: "cachalote"
title: "Cachalote: GameCube e Wii su Switch 2 con ricompilazione direttamente sulla console"
description: "Il nuovo progetto di Olmectron traduce il codice dei giochi direttamente sulla console prima dell'avvio. La prima release include un pacchetto sperimentale per Switch 2."
date: "2026-12-29"
category: emulatori
featured: true
projects: ["cachalote"]
sources: ["https://github.com/Olmectron/cachalote/releases/tag/v0.1.2","https://github.com/Olmectron/cachalote/blob/15372b1d99ba5f78ff8945cce2736df2e0cf5184/docs/wiki/Switch-2.md","https://github.com/Olmectron/cachalote/blob/15372b1d99ba5f78ff8945cce2736df2e0cf5184/docs/wiki/What-works.md","https://github.com/Olmectron/cachalote","https://github.com/Olmectron/cachalote/releases/tag/v0.1.4","https://github.com/Olmectron/cachalote/blob/main/docs/wiki/Switch-2.md","https://github.com/Olmectron/cachalote/commit/161a3d5f2a74f4d3fd60f992941aec2c2386da4a","https://github.com/Olmectron/cachalote/commit/dd592eff8fde18f7fea35b6718165f608d8dfa55","https://github.com/Olmectron/cachalote/commit/3e547164559cfb42544b8dcf16610b096b31bcc8","https://github.com/Olmectron/cachalote/releases","https://github.com/Olmectron/cachalote/releases/tag/v0.2.0"]
cover: "images/covers/news/cachalote.svg"
coverAlt: "Cachalote — GameCube, Wii e Wii U"
---

Olmectron ha pubblicato il 29 dicembre **Cachalote 0.1.2**, con archivi distinti per Switch e Switch 2. Il progetto punta a eseguire giochi GameCube, Wii e, in modo ancora incompleto, Wii U a partire dalle copie personali dei giocatori.

## Non serve ricompilare ogni gioco sul PC

L'approccio dichiarato traduce il codice dei giochi per la CPU della console prima dell'esecuzione, invece di interpretarlo istruzione per istruzione durante la partita. La traduzione avviene sulla console stessa. L'autore dichiara tempi di uno o due secondi per molti giochi e quattro-sei secondi per Wii U: non sono benchmark indipendenti.

## Switch 2: cosa funziona e cosa manca

La documentazione riporta GameCube e Wii come sperimentali su Switch 2, Wii U ancora in sviluppo. In dock a risoluzione 2× l'autore riferisce 60 fps in prove GameCube e Wii, con rallentamenti durante caricamenti ed effetti nuovi. Non è una promessa di compatibilità con tutti i giochi. Mancano save state, texture pack e varie funzioni delle console originali; l'icona HOME è prevista solo su Switch 1.

Per Switch 2 il riferimento dichiarato è firmware **23.0.1 con kaiHEN 20261208.1** e homebrew con memoria completa. Non è un nuovo exploit. La release include un archivio specifico per Switch 2 e checksum; il pacchetto non è stato testato indipendentemente. Conservate copie dei salvataggi e utilizzate esclusivamente dump personali.

[Release 0.1.2](https://github.com/Olmectron/cachalote/releases/tag/v0.1.2) · [Requisiti Switch 2](https://github.com/Olmectron/cachalote/blob/15372b1d99ba5f78ff8945cce2736df2e0cf5184/docs/wiki/Switch-2.md) · [Compatibilità e prestazioni dichiarate](https://github.com/Olmectron/cachalote/blob/15372b1d99ba5f78ff8945cce2736df2e0cf5184/docs/wiki/What-works.md).

## Aggiornamento del 31 dicembre 2026 — Cachalote 0.1.4 in pre-release

La pre-release 0.1.4 del 31 dicembre aggiunge l'accesso ai giochi da unità USB e rete, la visualizzazione dei comandi, vibrazione, microfoni, supporto ai pacchetti di texture e correzioni audio. L'interpolazione dei fotogrammi è opzionale e sperimentale. Cambiano le cartelle dei salvataggi secondo le convenzioni di Dolphin e Cemu: la migrazione è automatica e conserva il vecchio file con estensione .old. Fare comunque un backup prima di aggiornare.

La documentazione continua a indicare Switch 2 come sperimentale, con firmware 23.0.1 e kaiHEN 20261208.1; la compatibilità con 1.0.0 non è esplicitata. I risultati a velocità piena annunciati nelle note riguardano soprattutto Switch 1. Wii U resta incompleto. La pagina della pre-release è pubblica e indica uno ZIP distinto per Switch 2, ma l'elenco degli asset non si è caricato: non abbiamo verificato il file né eseguito prove indipendenti.

Due commit del 31 dicembre affrontano il ritmo dei fotogrammi su Switch 2: l'autore descrive un limite di 35–40 immagini al secondo legato alla sincronizzazione con lo schermo a refresh variabile, anche quando il carico di calcolo è basso. Il codice disattiva il VRR per quella finestra, corregge il conteggio dei fotogrammi in coda e introduce un ritmo basato su un clock interno quando necessario, limitato a Switch 2. La documentazione indica una correzione nello ZIP del 31 dicembre, ma non è stato possibile verificare che entrambi i commit siano inclusi nel pacchetto pubblicato. Nessun nuovo valore FPS verificato.

[Pre-release 0.1.4](https://github.com/Olmectron/cachalote/releases/tag/v0.1.4) · [Requisiti Switch 2](https://github.com/Olmectron/cachalote/blob/main/docs/wiki/Switch-2.md) · [Correzione sincronizzazione](https://github.com/Olmectron/cachalote/commit/161a3d5f2a74f4d3fd60f992941aec2c2386da4a) · [Modifica successiva](https://github.com/Olmectron/cachalote/commit/dd592eff8fde18f7fea35b6718165f608d8dfa55)

## Aggiornamento del 31 dicembre 2026 — Conferma dei pacchetti pubblici

La pre-release 0.1.4 del 31 dicembre alle 13:10 italiane elenca ZIP distinti per Switch e Switch 2, oltre a SHA256SUMS.txt. Le note sono state integrate per segnalare la sostituzione del pacchetto Switch 2 nella stessa giornata: secondo l'autore corregge giochi che rimanevano a 35–40 fotogrammi al secondo. Il pacchetto Switch 1 non è cambiato. Non è una nuova versione numerica né una garanzia di 60 FPS; non abbiamo scaricato i binari o effettuato test indipendenti. La migrazione dei salvataggi resta un motivo per conservare un backup.

[Release originale](https://github.com/Olmectron/cachalote/releases/tag/v0.1.4)

## Aggiornamento del 2 gennaio 2027 — Cachalote 0.2.0 aggiunge Nintendo 64 nei sorgenti

Il commit del 1° gennaio alle 23:08 italiane introduce il supporto sperimentale alle cartucce Nintendo 64 da dump personali, inclusi Rumble Pak, Controller Pak e Transfer Pak, oltre a GameCube, Wii e Wii U. Arrivano anche aggiornamenti dal programma, condivisione dei log, supporto Windows e interventi sulla regolarità di esecuzione. La documentazione classifica Nintendo 64 come sperimentale su entrambe le Switch. Il commit contiene i sorgenti; la pre-release 0.2.0 è stata successivamente confermata dai metadati ufficiali GitHub. Nessun nuovo risultato prestazionale su Switch 2 è stato verificato. Restano da confermare compatibilità con kaiHEN 1.0.0 e funzionamento su hardware; Wii U resta incompleto.

[Fonte originale 1](https://github.com/Olmectron/cachalote/commit/3e547164559cfb42544b8dcf16610b096b31bcc8) · [Fonte originale 2](https://github.com/Olmectron/cachalote/releases)

**Conferma del 2 gennaio 2027 — pacchetti pubblici.** La pre-release 0.2.0 è stata pubblicata il 1° gennaio alle 23:39 italiane. L'elenco ufficiale degli asset conferma tre ZIP distinti per Switch, Switch 2 e Windows, più SHA256SUMS.txt. Nintendo 64, aggiornamenti integrati e condivisione dei log sono inclusi nelle note della release; Windows e Switch 2 rimangono sperimentali. I pacchetti non sono stati scaricati né collaudati indipendentemente; nessun nuovo valore FPS su Switch 2 verificato.

[Pre-release 0.2.0](https://github.com/Olmectron/cachalote/releases/tag/v0.2.0)
