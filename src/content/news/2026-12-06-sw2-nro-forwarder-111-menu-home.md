---
slug: "sw2-nro-forwarder-111-menu-home"
title: "SW2 NRO Forwarder 1.1.1: homebrew direttamente dal menu HOME"
description: "Collegamenti nativi per le app NRO, creati sulla console o da PC; installazione sperimentale con rischi per la memoria interna."
date: "2026-12-06"
category: homebrew
featured: true
projects: ["sw2-nro-forwarder"]
sources: ["https://github.com/ImDella/sw2-nro-forwarder/releases/tag/v1.1.1","https://github.com/ImDella/sw2-nro-forwarder","https://github.com/Hinoaaaaaf212/SeedSwap"]
cover: "images/covers/news/sw2-nro-forwarder-111-menu-home.svg"
coverAlt: "Homebrew dal menu HOME — SW2 NRO Forwarder 1.1.1"
---

Il 6 dicembre ImDella ha pubblicato SW2 NRO Forwarder 1.1.1. L'idea è semplice: aprire le applicazioni homebrew dal menu HOME della Switch 2 invece di cercarle ogni volta in hbmenu.

## Collegamenti nativi, non nuove app

Il programma genera e verifica piccoli pacchetti che puntano alle applicazioni NRO sulla microSD. La versione per console integra il loader; sono disponibili anche strumenti desktop per Windows, Linux e macOS. A differenza dei forwarder Switch 1, questi collegamenti utilizzano un host nativo Switch 2, con accesso alle risorse previste da tale ambiente. Non sono un nuovo exploit.

## Compatibilità e rischi

Il riferimento dichiarato è firmware **23.0.1**, kaiHEN 20261201.1 o successivo e SeedSwap 1.5.0+. L'autore riferisce test su hardware reale con installazione nella memoria interna; l'installazione su microSD Express non è stata testata. Dopo un riavvio completo serve ancora riattivare l'ambiente homebrew.

L'installazione di titoli non firmati modifica i database di sistema. Il progetto avverte esplicitamente del rischio di brick, perdita di dati e ban. Non è una semplice personalizzazione grafica: consigliamo di non sperimentare sulla console principale. Non risultano test indipendenti né supporto confermato al firmware 23.5.0.
