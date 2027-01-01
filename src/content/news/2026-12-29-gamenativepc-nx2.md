---
slug: "gamenativepc-nx2"
title: "GameNativePC NX2 0.0.68: primi giochi Windows a 32 bit e audio corretto"
description: "FATE è dichiarato giocabile a 63–71 FPS con modifiche manuali; Venba raggiunge la prima scena con audio. La build rimane sperimentale."
date: "2026-12-29"
category: homebrew
projects: ["gamenativepc-nx2"]
sources: ["https://github.com/MEGASLAVMAN/GameNativePC-NX2","https://github.com/MEGASLAVMAN/GameNativePC-NX2/releases/tag/v0.0.48","https://www.tomshardware.com/video-games/nintendo/unreleased-nintendo-switch-2-homebrew-said-to-put-pc-games-on-the-console-ounce86-runs-linux-with-windows-and-x86-translation-layers-to-play-various-3d-titles-smoothly","https://github.com/MEGASLAVMAN/GameNativePC-NX2#english","https://github.com/MEGASLAVMAN/GameNativePC-NX2/releases/tag/v0.0.68","https://x.com/_itsPLK/status/2137536011072688392","https://teapawt.net/_itsPLK/status/2137536011072688392","https://en.gamegpu.com/news/zhelezo/nintendo-switch-2-vydajot-30-fps-v-dark-souls-iii-cherez-neofitsialnyj-klient-steamgrator","https://github.com/ounce86/ounce86.github.io/commit/a743510144ee2c94d6e52d29cb846d59f74e3e99","https://github.com/ounce86/ounce86.github.io/commit/0a092462728d426ec6cd77e96cbc65c4d1663299","https://github.com/ounce86/ounce86.github.io/commit/8ab6447678bdd6538142eba1afb0aebfdefa3be8","https://github.com/ounce86/ounce86.github.io/commit/a5208cf42c38cfa07a232792cc76bf8babe3b943"]
cover: "images/covers/news/gamenativepc-nx2.svg"
coverAlt: "GameNativePC NX2 — Una libreria locale su Switch 2"
---

La build sperimentale 0.0.48 presenta una libreria con copertine e impostazioni separate per ogni gioco. Il progetto deriva da Steamgrator Wine e punta a eseguire titoli Windows a 64 bit direttamente sulla console.

## Una libreria locale su Switch 2

Il test documentato riguarda Dale & Dawson. Lo sviluppatore mostra il menu principale, ma la lobby online dipende da Steam e non è disponibile nella prova. Non c’è ancora una lista estesa di giochi verificati.

## Requisiti e limiti

Per la build del 28 dicembre servono un ambiente homebrew funzionante, i componenti Wine e i file dei propri giochi. Il solo eseguibile NRO non basta.

Il progetto è distinto da Ounce86, mostrato da PLK in una dimostrazione separata. I giochi apparsi in quella dimostrazione non provano la compatibilità di GameNativePC.

[Documentazione](https://github.com/MEGASLAVMAN/GameNativePC-NX2) · [Versione 0.0.48 (anteprima)](https://github.com/MEGASLAVMAN/GameNativePC-NX2/releases/tag/v0.0.48)

[Approfondimento](https://www.tomshardware.com/video-games/nintendo/unreleased-nintendo-switch-2-homebrew-said-to-put-pc-games-on-the-console-ounce86-runs-linux-with-windows-and-x86-translation-layers-to-play-various-3d-titles-smoothly)

## Aggiornamento del 29 dicembre 2026 — Venba arriva al menu senza audio

La versione GOG di Venba raggiunge il menu a 60 fps secondo lo sviluppatore. La prova richiede file di Wine a 32 bit che mancano nella versione distribuita e l’audio è disattivato.

Il dato riguarda la schermata iniziale. La giocabilità resta da verificare, mentre per Dale & Dawson rimane la dipendenza dai servizi di Steam.

[Fonte 1](https://github.com/MEGASLAVMAN/GameNativePC-NX2#english)

## Aggiornamento del 30 dicembre 2026 — FATE e Venba, primi risultati a 32 bit

La prerelease **0.0.68** del 30 dicembre (02:20 UTC) corregge il formato audio usato da Venba e permette di tornare dal gioco alla libreria. L’autore riferisce che FATE: The Traitor Soul, nella versione GOG a 32 bit, è giocabile a 63–71 FPS con audio e modifiche manuali specifiche; queste modifiche non sono ancora automatizzate. Venba raggiunge la prima scena con audio ma può ancora bloccarsi. Dale & Dawson rimane fermo al menu per la dipendenza da Steam.

La release elenca un NRO e un archivio SD con Wine e FEX a 32 e 64 bit e DXVK. L’autore precisa che il pacchetto completo non è stato ancora provato su una microSD pulita. I risultati non sono benchmark indipendenti né prova di compatibilità generale con i giochi Windows. Serve kaiHEN già funzionante; non è indicata una nuova compatibilità firmware. I giochi non sono inclusi.

[Fonte 1](https://github.com/MEGASLAVMAN/GameNativePC-NX2/releases/tag/v0.0.68)

## Aggiornamento del 30 dicembre 2026 — Ounce86, un progetto separato: nuovi tentativi con Red Dead Redemption 2

Nel thread del 28 dicembre attribuito a PLK, consultabile attraverso una copia pubblica dei messaggi (la pagina originale su X non è accessibile direttamente), lo sviluppatore riferisce che Red Dead Redemption 2 inizialmente raggiungeva il menu ma andava in crash dopo il caricamento. In un aggiornamento successivo dichiara di essere entrato in gioco, con memoria disponibile molto limitata. La stampa del 30 dicembre riprende lo stesso sviluppo.

Si tratta di una dichiarazione dell'autore relativa a Ounce86, non di un risultato di GameNativePC o Steamgrator. Non dimostra che il titolo sia giocabile stabilmente, né fornisce un benchmark o un pacchetto pubblico. Ounce86 rimane una dimostrazione in sviluppo.

[Fonte 1](https://x.com/_itsPLK/status/2137536011072688392) · [Fonte 2](https://teapawt.net/_itsPLK/status/2137536011072688392) · [Fonte 3](https://en.gamegpu.com/news/zhelezo/nintendo-switch-2-vydajot-30-fps-v-dark-souls-iii-cherez-neofitsialnyj-klient-steamgrator)

## Aggiornamento del 30 dicembre 2026 — Ounce86 pubblica i risultati dei test

Il repository del sito Ounce86 contiene ora una tabella di prove datate 30 dicembre: a 1280 × 720, Bad North raggiunge 59,8 FPS dichiarati nel tutorial, Batman: Arkham Asylum 47,6–48,7 FPS in una prima area e Team Fortress 2 15–23 FPS in una partita offline con bot. Sono risultati circoscritti alle scene e configurazioni indicate dagli autori, non misure indipendenti né prove di giocabilità completa. Non si tratta di una release del runtime e questi risultati non vanno attribuiti a GameNativePC.

[Repository dei risultati](https://github.com/ounce86/ounce86.github.io/commit/a743510144ee2c94d6e52d29cb846d59f74e3e99)

## Aggiornamento del 31 dicembre 2026 — Ounce86 prova anche Ubisoft Connect

La documentazione aggiornata il 31 dicembre dichiara l'installazione di giochi direttamente dalla console e l'avvio di Rayman Legends acquistato su Epic tramite Ubisoft Connect, con 60 FPS nel primo livello dopo modifiche specifiche. Rayman Origins è dichiarato a 60 FPS anche tramite Ubisoft Connect. Questi sono test degli autori di Ounce86, non di GameNativePC; non dimostrano la compatibilità generale dei launcher. Non è una release del runtime e non risultano verifiche indipendenti.

[Fonte originale 1](https://github.com/ounce86/ounce86.github.io/commit/0a092462728d426ec6cd77e96cbc65c4d1663299) · [Fonte originale 2](https://github.com/ounce86/ounce86.github.io/commit/8ab6447678bdd6538142eba1afb0aebfdefa3be8)

## Aggiornamento del 1 gennaio 2027 — Ounce86 prova Team Fortress 2 e Half-Life 2: Update

Il progetto separato Ounce86 ha pubblicato nuovi risultati alle 04:07 italiane. Per Team Fortress 2, con partita gestita da un server su un altro computer, gli autori riportano 47–56 FPS con 12 bot a 720p, 39–45 con 23 bot e 44–48 con 12 bot a 1080p. In locale, durante uno scontro con bot, indicano invece 21–25 FPS. La mappa richiede circa due minuti e mezzo per caricarsi, con texture ridotte rispetto al livello alto; i server con anti-cheat Valve non sono stati provati.

Half-Life 2: Update, titolo Windows a 32 bit, raggiungerebbe 69–145 FPS a 1080p nella sequenza iniziale fino alla stazione. Gli autori precisano che con la loro copia caricano soltanto le mappe della demo. Entrambi i test usano Steam, Wine 12 e DXVK, con CPU a 1702 MHz. Non sono benchmark indipendenti né prove di compatibilità completa. Il sito documenta inoltre l'impiego di vari modelli AI nello sviluppo. Non è stato pubblicato un nuovo pacchetto del runtime, né si tratta di risultati di GameNativePC.

[Fonte originale](https://github.com/ounce86/ounce86.github.io/commit/a5208cf42c38cfa07a232792cc76bf8babe3b943)
