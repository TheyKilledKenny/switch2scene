---
slug: "ounce-clk-monitor"
title: "Ounce-clk e Ounce-Monitor 1.0.0: frequenze, ventola e FPS su Switch 2"
description: "Due nuovi strumenti di NaGaa95 per kaiHEN: profili di frequenza per gioco e telemetria in tempo reale. Entrambi disponibili in una prima release pubblica."
date: "2027-01-01"
category: modding
featured: false
projects: ["ounce-clk","ounce-monitor"]
sources: ["https://github.com/NaGaa95/Ounce-clk","https://github.com/NaGaa95/Ounce-clk/releases/tag/1.0.0","https://github.com/NaGaa95/Ounce-clk/commit/97fb25f386d485eef98a0fc26f99b88976cf1ec0","https://github.com/NaGaa95/Ounce-Monitor","https://github.com/NaGaa95/Ounce-Monitor/releases/tag/1.0.0","https://github.com/NaGaa95/Ounce-Monitor/commit/0f1348186eee9ab863abcebd1d911522ad341d76","https://github.com/retronx-team/sys-clk","https://github.com/masagrator/Status-Monitor-Overlay","https://github.com/ppkantorski/Lite-Salt"]
cover: "images/covers/news/ounce-clk-monitor.svg"
coverAlt: "Ounce-clk e Ounce-Monitor — Frequenze e telemetria su Switch 2"
---

Il 1° gennaio 2027 NaGaa95 apre l'anno con due strumenti complementari per Switch 2. Ounce-clk gestisce le frequenze e la ventola; Ounce-Monitor mostra le informazioni sul funzionamento della console direttamente durante il gioco. I primi sorgenti risalgono alle 01:02 italiane e le due release 1.0.0 sono state pubblicate alle 02:51, con un archivio ZIP ciascuna.

## Ounce-clk: profili per ogni gioco

Il plugin, derivato da sys-clk, permette di configurare profili distinti per uso in portatile, nel dock e durante la ricarica. Include governor CPU e GPU, boost automatico della CPU, modifiche temporanee e curve personalizzabili della ventola. L'overlay mostra anche carichi, temperature, tensioni e batteria.

Il progetto dichiara limiti differenti in alimentazione a batteria; non ci sono misure indipendenti di prestazioni o stabilità. Modificare frequenze e raffreddamento può aumentare consumi e temperature, provocare crash o danneggiare la console. L'autore avverte di non usare contemporaneamente altri plugin che modificano le frequenze.

## Ounce-Monitor: controllare cosa succede mentre giochi

Il secondo progetto deriva da Status Monitor Overlay. Si può scegliere tra una vista completa, una finestra ridotta, una barra Micro, un grafico degli FPS, il solo contatore o la visualizzazione delle risoluzioni interne. Sono disponibili pagine per batteria, alimentatore, motori video e rete. I pannelli sono configurabili.

## Requisiti e disponibilità

Entrambi richiedono kaiHEN 1.0.0 o successivo e Ultrahand 2.7.0 o successivo. Ounce-Monitor richiede inoltre Lite Salt per FPS e risoluzioni. Il firmware esatto non è specificato nelle note dei due progetti: non si tratta di un nuovo metodo per attivare kaiHEN. I due ZIP sono elencati nelle release ufficiali, ma non sono stati scaricati né collaudati indipendentemente.

[Release Ounce-clk 1.0.0](https://github.com/NaGaa95/Ounce-clk/releases/tag/1.0.0) · [Release Ounce-Monitor 1.0.0](https://github.com/NaGaa95/Ounce-Monitor/releases/tag/1.0.0)
