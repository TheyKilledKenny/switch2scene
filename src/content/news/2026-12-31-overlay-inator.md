---
slug: "overlay-inator"
title: "overlay-inator collega i plugin kaiHEN alle notifiche di Ultrahand"
description: "Un servizio leggero propone un ponte per notifiche e registro di app e mod, lasciando a Ultrahand originale la visualizzazione degli overlay."
date: "2026-12-31"
category: homebrew
projects: ["overlay-inator"]
sources: ["https://github.com/Doofenshmirtz-Homebrew-Incorporated/overlay-inator","https://github.com/Doofenshmirtz-Homebrew-Incorporated/overlay-inator/commit/16ebe88d4adf290b94ccd393baa8dfc4fee70d69","https://github.com/ppkantorski/nx-ovlloader/releases/tag/v2.1.0"]
cover: "images/covers/news/overlay-inator.svg"
coverAlt: "overlay-inator — Notifiche e registro app"
---

Il primo commit di **overlay-inator**, pubblicato il 30 dicembre alle 19:46 CET, propone un collegamento tra i programmi della scena Switch 2 e Ultrahand originale. Non è un nuovo overlay grafico: il plugin fornisce un servizio a cui le app possono inviare notifiche e aggiornamenti.

Il servizio traduce le richieste nel formato delle notifiche di Ultrahand, gestisce un registro di massimo 16 app o mod e offre un interruttore per le notifiche nel menu plugin. Il rendering rimane a carico di Ultrahand e nx-ovlloader.

## Requisiti

Il progetto indica kaiHEN 1.0.0+ o okaihen, Ultrahand 2.7.0+ e nx-ovlloader 2.1.0+. Il README distingue due formati alternativi di plugin da non usare contemporaneamente. Il firmware numerico non è dichiarato; non emerge alcun nuovo supporto ai firmware recenti.

Il codice include test per PC, ma non abbiamo verificato una release pubblica, l'esito dei test o il funzionamento su console. Per ora è un nuovo progetto nei sorgenti.

[Repository e sorgenti](https://github.com/Doofenshmirtz-Homebrew-Incorporated/overlay-inator) · [Primo commit](https://github.com/Doofenshmirtz-Homebrew-Incorporated/overlay-inator/commit/16ebe88d4adf290b94ccd393baa8dfc4fee70d69)
