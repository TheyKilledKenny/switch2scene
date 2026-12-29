---
slug: "kaihen-remote-devtools"
title: "kaiHEN Remote DevTools permette di gestire i plugin dal PC"
description: "Con la prima versione di kaiHEN Remote DevTools chi sviluppa un plugin può riavviarlo dal computer e catturare una schermata del gioco o della HOME senza passare ogni volta dai menu della console."
date: "2026-12-27"
category: homebrew
projects: ["kaihen-remote-devtools"]
sources: ["https://github.com/ItsNerisma/kaihen-remote-devtools","https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.1.0","https://github.com/ItsNerisma/kaihen-remote-devtools/releases/tag/v0.3.0","https://github.com/ItsNerisma/sw2-notify-lib","https://github.com/ItsNerisma/sw2-notify-lib/releases/tag/v0.2.0"]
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
