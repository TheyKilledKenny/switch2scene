---
slug: "kaihen-remote-devtools"
title: "kaiHEN Remote DevTools permette di gestire i plugin dal PC"
description: "Con la prima versione di kaiHEN Remote DevTools chi sviluppa un plugin può riavviarlo dal computer e catturare una schermata del gioco o della HOME senza passare ogni volta dai menu della console."
date: "2026-12-27"
category: homebrew
projects: ["kaihen-remote-devtools"]
sources: ["https://github.com/ItsNerisma/kaihen-remote-devtools","https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.1.0","https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.3.0","https://github.com/ItsNerisma/sw2-notify-lib","https://github.com/ItsNerisma/sw2-notify-lib/releases/tag/v0.2.0","https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.4.0","https://github.com/ItsNerisma/kaihen-remote-devtools/commit/47adf122a313dcbdf87021e06cfaaede0cc1579a","https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.4.1","https://github.com/ItsNerisma/kaihen-remote-devtools/commit/590b5014fc071582ad549fe3bd74a83c95b37c9a","https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.5.0"]
cover: "images/covers/news/kaihen-remote-devtools.svg"
coverAlt: "kaiHEN Remote DevTools — Plugin e schermate dal PC"
---

Con la prima versione di kaiHEN Remote DevTools chi sviluppa un plugin può riavviarlo dal computer e catturare una schermata del gioco o della HOME senza passare ogni volta dai menu della console.

## Plugin e schermate dal PC

Il progetto di ItsNerisma abbina un plugin per Switch 2 a un programma da terminale. Dal PC si possono controllare i plugin in esecuzione e trasferire file sulla microSD. I comandi consentono anche di cancellare intere cartelle.

## Requisiti e limiti

La versione 0.1.0 del 27 dicembre richiede una build recente di kaiHEN. Lo sviluppatore specifica che la 20261201.1 è troppo vecchia. Sul computer serve Node.js 22 o successivo.

Il servizio accetta comandi senza autenticazione. Chi riesce a raggiungerlo sulla rete può controllarlo. L’autore raccomanda di usarlo soltanto su reti fidate.

[Documentazione](https://github.com/ItsNerisma/kaihen-remote-devtools) · [Versione 0.1.0](https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.1.0)

## Aggiornamento del 29 dicembre 2026 — La 0.3.0 registra video direttamente sul PC

La release del 29 dicembre aggiunge la registrazione dello schermo da terminale, in 1080p a 30 FPS oppure 720p a 60 FPS, senza audio. Il computer riceve il filmato anche mentre si riavviano o aggiornano i plugin. Durante la registrazione non sono disponibili gli screenshot e le notifiche di khtools. Serve FFmpeg sul PC e occorre aggiornare sia il plugin sia il client. L'autore dichiara test su una sola Switch 2 con kaiHEN main del 19 dicembre; la release ufficiale 20261201.1 non basta.

Le notifiche arrivano da sw2-notify-lib, libreria C dello stesso autore utilizzabile anche in altri plugin e NRO. La sua release 0.2.0 del 29 dicembre aggiunge grassetto e corsivo; con Ultrahand attivo le notifiche vengono delegate all'overlay senza formattazione. Le build della libreria 0.1.0 e 0.2.0 non possono visualizzare contemporaneamente le proprie schede. L'autore dichiara test solo su firmware 23.0.1; le animazioni sovrapposte ai giochi non sono ancora verificate. Il servizio remoto resta privo di autenticazione: utilizzarlo esclusivamente su una rete fidata.

[Fonte 1](https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.3.0) · [Fonte 2](https://github.com/ItsNerisma/sw2-notify-lib) · [Fonte 3](https://github.com/ItsNerisma/sw2-notify-lib/releases/tag/v0.2.0)

## Aggiornamento del 30 dicembre 2026 — La 0.4.0 porta diagnostica CPU, memoria e controller virtuale

La release pubblicata il 30 dicembre alle 09:22 UTC aggiunge sequenze di input con pulsanti, stick e attese, utili per riprodurre problemi in modo ripetibile. Il client può esaminare codice e dati dell'applicazione in esecuzione e campionare intervalli di memoria; la memoria heap non è leggibile e il comando per l'heap FS è disabilitato. Il monitor mostra il carico dei core accessibili al plugin: serve kaiHEN 1.0.0 o successivo e il runtime multicore per avere una visione completa. Per le altre funzioni il README indica almeno il commit 4ca9fe7 di kaiHEN e Node.js 22 sul PC. Sono pubblicati il plugin NSO e il pacchetto del client; non abbiamo provato i binari. Mancano ancora i crash report. Il servizio non ha autenticazione, quindi va confinato a una rete fidata.

[Release 0.4.0](https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.4.0) · [Fonte 2](https://github.com/ItsNerisma/kaihen-remote-devtools/commit/47adf122a313dcbdf87021e06cfaaede0cc1579a)

## Aggiornamento del 1° gennaio 2027 — La 0.4.1 corregge il controller virtuale nelle app a un giocatore

La release del 1° gennaio alle 17:23 italiane corregge il rifiuto del controller virtuale nelle applicazioni che accettano un solo giocatore. Se necessario, il plugin spegne il controller fisico del giocatore 1 e segnala l'operazione; se lo slot resta indisponibile, non invia input. L'autore dichiara una prova con un controller wireless, ma non con controller USB, una coppia di Joy-Con o un gioco commerciale. Sono disponibili il plugin NSO e il client TGZ, entrambi da aggiornare; la build usa kaiHEN 1.0.0. Il firmware numerico non è indicato per questa prova. Il servizio resta senza autenticazione: usarlo solo su reti fidate.

[Release 0.4.1](https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.4.1) · [Modifiche ai sorgenti](https://github.com/ItsNerisma/kaihen-remote-devtools/commit/590b5014fc071582ad549fe3bd74a83c95b37c9a)

## Aggiornamento del 2 gennaio 2027 — Remote DevTools 0.5.0 usa i Joy-Con 2 in portatile

La release del 1° gennaio alle 19:47 italiane invia i comandi ai Joy-Con 2 collegati alla console in modalità portatile, evitando che l'applicazione debba selezionare un nuovo controller virtuale. In dock o con un Joy-Con mancante resta il Pro Controller virtuale. L'autore dichiara prove su firmware 23.0.1 con kaiHEN 1.0.0, sul menu HOME e un gioco, con D-pad, stick sinistro, A e HOME; stick destro, altri tasti e risveglio non verificati. Sono elencati NSO e TGZ. Il servizio non è autenticato: solo su reti fidate.

[Fonte originale 1](https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.5.0)
