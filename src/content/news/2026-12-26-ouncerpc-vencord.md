---
slug: "ouncerpc-vencord"
title: "OunceRPC mostra su Discord il gioco in corso su Switch 2 tramite Vencord"
description: "Il plugin di DaanVanHorssen sostituisce il programma Python sul computer di chi usa OunceRPC. Una volta associata la console sulla rete locale, Vencord aggiorna lo stato di Discord con il titolo in esecuzione."
date: "2026-12-26"
category: pc-accessori
projects: ["ouncerpc-vencord"]
sources: ["https://github.com/DaanVanHorssen/ouncerpc-vencord","https://github.com/DaanVanHorssen/ouncerpc-vencord/commit/8d41c83458aa1e8de0ccc16ae2006f029d9e1d78","https://github.com/DaanVanHorssen/ouncerpc-vencord/releases/tag/v0.1.0","https://github.com/DaanVanHorssen/ouncerpc-v2","https://github.com/DaanVanHorssen/ouncerpc-v2/releases/tag/v2.0.0","https://github.com/DaanVanHorssen/ouncerpc-v2/commit/fde3d8156814daf5ad7bfe686dc3b4e739497717"]
cover: "images/covers/news/ouncerpc-vencord.svg"
coverAlt: "OunceRPC for Vencord — Il gioco nello stato Discord"
---

OunceRPC è un sistema non ufficiale per mostrare nel profilo Discord il gioco in corso su Switch 2. Il modulo sulla console comunica con un programma sul computer. Il plugin di DaanVanHorssen per Vencord, una modifica non ufficiale del client Discord, sostituisce il precedente programma di accompagnamento in Python. Serve una Switch 2 già abilitata alle app non ufficiali tramite kaiHEN, sulla stessa rete locale del PC.

## Il gioco nello stato Discord

L’autore dichiara di aver provato la comunicazione con una console e con un simulatore del protocollo. La ricerca delle immagini può comunicare gli identificativi dei giochi a servizi esterni.

## Che cosa serve

Servono il modulo OunceRPC sulla console con kaiHEN e una compilazione di Vencord da sorgente sul PC. Il progetto non indica un firmware minimo specifico.

Si tratta di un plugin non ufficiale. Le modifiche al client possono comportare rischi per l’account Discord. Non abbiamo provato il plugin.

[Documentazione del progetto](https://github.com/DaanVanHorssen/ouncerpc-vencord)

[Fonte 1](https://github.com/DaanVanHorssen/ouncerpc-vencord/commit/8d41c83458aa1e8de0ccc16ae2006f029d9e1d78)

## Aggiornamento del 27 dicembre 2026 — Versione 0.1.0

La prima versione del plugin è disponibile per Vencord su computer. Sostituisce il programma di accompagnamento in Python.

[Versione 0.1.0 su GitHub, 26 dicembre 2026](https://github.com/DaanVanHorssen/ouncerpc-vencord/releases/tag/v0.1.0)

## Aggiornamento del 2 gennaio 2027 — OunceRPC V2 ripristina la compatibilità con kaiHEN 1.0.0

Alle 02:15 italiane è uscita la versione **2.0.0** del successore OunceRPC V2, mantenuto dallo stesso autore del plugin Vencord. Mostra il nome del gioco, la copertina e il tempo di gioco nel profilo Discord. Il pacchetto riunisce il componente per la console e quello per il computer; console e PC devono essere sulla stessa rete. L'autore riferisce prove su hardware reale, non verificate indipendentemente.

### Approfondimento tecnico

Il modulo console mantiene il nome `ouncerpc.nso` (file NSO), mentre sul PC è previsto Vencord oppure il metodo originale. La release elenca ZIP e modulo NSO separato. Il componente facoltativo di riparazione automatica delle modifiche a Discord richiede privilegi amministrativi su Windows: non eseguire script non verificati e valutare le conseguenze per sicurezza e account. Nessun firmware numerico specifico è indicato. Non è una nuova vulnerabilità della console.

[Repository OunceRPC V2](https://github.com/DaanVanHorssen/ouncerpc-v2) · [Release 2.0.0](https://github.com/DaanVanHorssen/ouncerpc-v2/releases/tag/v2.0.0)
