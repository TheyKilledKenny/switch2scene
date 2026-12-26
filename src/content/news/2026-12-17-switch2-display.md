---
slug: "switch2-display"
title: "Switch 2 Display: la console diventa un secondo monitor"
description: "Un secondo schermo esteso per Windows, via USB-C o Wi-Fi."
date: "2026-12-17"
category: pc-accessori
featured: false
projects: ["switch2-display"]
sources: ["https://github.com/DarkEslariate/switch2-display", "https://github.com/DarkEslariate/switch2-display/releases/tag/v1.0.1", "https://github.com/DarkEslariate/switch2-display/commit/32e30568188508cdfa8732498800a83436bef728", "https://github.com/DarkEslariate/switch2-display/commit/3bea6078d2b7f42683a86ac4f2c83751064b6255", "https://github.com/DarkEslariate/switch2-display/tree/v1.1.1", "https://github.com/DarkEslariate/switch2-display/commit/22b98618af3287896e9edb8fb6e6477a8a681cfd", "https://github.com/DarkEslariate/switch2-display/releases/tag/v0.1.0-beta", "https://github.com/DarkEslariate/switch2-display/releases/tag/v1.2.0"]
cover: "images/covers/news/switch2-display.svg"
coverAlt: "Switch 2 Display — Secondo monitor Windows"
---

Un secondo schermo esteso per Windows, via USB-C o Wi-Fi. Driver virtuale, audio e risoluzione fino a 1080p a 120 Hz dichiarati. La 1.0.1 corregge l'estrazione Brewstore, senza novità funzionali.

## Requisiti e limiti

Windows 10/11 x64, kaiHEN e ounce-hbmenu. Prestazioni dichiarate dall'autore, non verificate indipendentemente; firmware esatto non specificato.

[Fonte originale](https://github.com/DarkEslariate/switch2-display).

## Aggiornamento del 24 dicembre 2026 — Meno tentativi di connessione a vuoto

Nella 1.1.1 la ricerca del PC sulla rete usa meno scansioni TCP. Il display virtuale passa a 120 Hz solo dopo la connessione. In questo modo Windows evita di cambiare frequenza mentre la console sta ancora cercando il computer. L’autore avverte che il monitor principale può comunque lampeggiare brevemente quando si collega o si scollega Switch 2.

[Fonte 1](https://github.com/DarkEslariate/switch2-display/commit/32e30568188508cdfa8732498800a83436bef728) · [Fonte 2](https://github.com/DarkEslariate/switch2-display/commit/3bea6078d2b7f42683a86ac4f2c83751064b6255)

[Codice della versione 1.1.1](https://github.com/DarkEslariate/switch2-display/tree/v1.1.1)

## Aggiornamento del 25 dicembre 2026 — Touch, giroscopio e Joy-Con 2 per controllare Windows

Con la 1.2.0 la console può inviare al PC i tocchi sullo schermo e i comandi dei controller mentre mostra il desktop di Windows. Si può usare il Joy-Con 2 come mouse oppure presentare al gioco un controller virtuale Xbox 360 o DualShock 4.

La modifica del 25 dicembre documenta anche giroscopio, vibrazione e collegamento USB. Il comportamento effettivo dipende dal programma Windows e dal tipo di controller che riconosce. Abbiamo verificato il tag della versione, senza prove dirette su hardware.

[Fonte 1](https://github.com/DarkEslariate/switch2-display/commit/22b98618af3287896e9edb8fb6e6477a8a681cfd)

## Aggiornamento del 26 dicembre 2026 — Una beta per estendere il desktop Linux

La beta 0.1.0 del programma per Linux crea uno schermo virtuale con VKMS e invia il video alla console in H.264. L’autore riporta una prova via USB su Switch 2 e indica fino a 120 fps a 1080p. È disponibile anche un collegamento Wi-Fi. Il supporto alle distribuzioni Linux resta parziale.

La numerazione è separata dalla 1.2.0 per Windows. Per quest’ultima occorre aggiornare insieme le due applicazioni, su PC e console, perché comunicano con la versione 5 del protocollo.

[Fonte 1](https://github.com/DarkEslariate/switch2-display/releases/tag/v0.1.0-beta) · [Fonte 2](https://github.com/DarkEslariate/switch2-display/releases/tag/v1.2.0)
