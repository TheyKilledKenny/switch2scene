---
slug: "warmswitch"
title: "WarmSwitch aggiunge un filtro notturno regolabile ai giochi di Switch 2"
description: "WarmSwitch 1.0.0 permette di scegliere una tonalità più calda per lo schermo durante il gioco. Un’app regola il filtro applicato dal plugin."
date: "2026-12-29"
category: homebrew
projects: ["warmswitch"]
sources: ["https://github.com/hpr/warmswitch","https://github.com/hpr/warmswitch/releases/tag/v1.0.0","https://github.com/hpr/warmswitch/commit/43549073a7a408430a0e88541658d515c8191bc3","https://github.com/hpr/warmswitch/releases/tag/v43549073a7a4","https://github.com/hpr/warmswitch/releases/tag/v16774db833ed","https://github.com/hpr/warmswitch/commit/16774db833ed0755b3a0dca2fb64023be60bcfe5","https://github.com/hpr/warmswitch/blob/16774db833ed0755b3a0dca2fb64023be60bcfe5/docs/C_BUTTON_FINDINGS.md","https://github.com/hpr/warmswitch/commit/d81297587959a8c98c55c4dd4f9bef7cf0f36dc5","https://github.com/hpr/warmswitch/commit/605922fd3b209bce6b3685bcb6b688687b00ee7f","https://github.com/hpr/warmswitch/releases/tag/v605922fd3b20"]
cover: "images/covers/news/warmswitch.svg"
coverAlt: "WarmSwitch — Colori più caldi in partita"
---

WarmSwitch 1.0.0 permette di scegliere una tonalità più calda per lo schermo durante il gioco. Un’app regola il filtro applicato dal plugin.

## Colori più caldi in partita

Il cambiamento si nota anche passando dalla partita ai comandi di sistema. Per evitare problemi grafici il filtro si spegne nella schermata di blocco, nelle impostazioni rapide, durante la regolazione del volume e nel menu di spegnimento.

## Requisiti e limiti

Il pacchetto contiene il modulo e il programma di configurazione per kaiHEN.

La tinta rossa simula la modalità notturna dei telefoni. L’autore precisa che la resa differisce da quella di Android.

[Documentazione](https://github.com/hpr/warmswitch) · [Versione 1.0.0](https://github.com/hpr/warmswitch/releases/tag/v1.0.0)

## Aggiornamento del 31 dicembre 2026 — Il filtro passa anche da Ultrahand

Il 30 dicembre hpr ha aggiunto un overlay Ultrahand con interruttore e cursore della tonalità. L'app homebrew e l'overlay condividono la stessa scala di 16 preset; il plugin restituisce il controllo a Ultrahand quando si usa la combinazione di apertura del menu. Il pulsante GameChat non è gestibile direttamente dal modulo di sistema, secondo l'autore. La release identificata dal commit contiene ZIP, NRO e NSO; l'overlay OVL non è elencato separatamente fra gli asset e non ne abbiamo verificato la presenza nello ZIP. Serve kaiHEN; firmware preciso e prove hardware della nuova revisione non confermati.

[Fonte 1](https://github.com/hpr/warmswitch/commit/43549073a7a408430a0e88541658d515c8191bc3) · [Fonte 2](https://github.com/hpr/warmswitch/releases/tag/v43549073a7a4)

## Aggiornamento del 31 dicembre 2026 — Il limite del tasto GameChat spiegato dai test

La nuova build identificata come **v16774db833ed**, pubblicata alle 01:29 italiane, accompagna la documentazione di circa 15 esperimenti che l'autore riferisce di aver effettuato su Switch 2 con firmware 23.0.1 e kaiHEN. Nella configurazione studiata, il modulo che mantiene il filtro caldo dietro al gioco non riceve gli eventi del tasto C (GameChat). Un overlay può riceverli quando è visibile, ma non mantiene il filtro una volta chiuso. L'autore indica quindi la combinazione di pulsanti configurabile come soluzione funzionante per cedere il controllo dello schermo a Ultrahand.

Non si tratta di una nuova funzione del tasto C. La release elenca ZIP, NSO, NRO, toolbox.json e checksum; non compare un OVL separato e non abbiamo verificato il contenuto dello ZIP. Le prove sono dichiarate dallo sviluppatore, non indipendenti; la conclusione riguarda l'architettura attuale del progetto.

[Release](https://github.com/hpr/warmswitch/releases/tag/v16774db833ed) · [Analisi originale](https://github.com/hpr/warmswitch/blob/16774db833ed0755b3a0dca2fb64023be60bcfe5/docs/C_BUTTON_FINDINGS.md) · [Commit](https://github.com/hpr/warmswitch/commit/16774db833ed0755b3a0dca2fb64023be60bcfe5)

## Aggiornamento del 31 dicembre 2026 — WarmSwitch diventa un unico overlay a schermo intero

La build pubblica v605922fd3b20 del 31 dicembre alle 02:47 UTC sostituisce il vecchio daemon kaiHEN e l'app NRO con un unico overlay Ultrahand a schermo intero. Una modalità permette di regolare i 16 preset e i parametri avanzati; l'altra mantiene la tinta sul gioco lasciando passare i comandi. La configurazione viene migrata al primo salvataggio in /config/warmswitch/config.ini. La release elenca OVL, ZIP e checksum. Test delle transizioni su PC dichiarati; nessuna prova indipendente della nuova architettura su console.

[Release e OVL](https://github.com/hpr/warmswitch/releases/tag/v605922fd3b20) · [Nuova architettura](https://github.com/hpr/warmswitch/commit/d81297587959a8c98c55c4dd4f9bef7cf0f36dc5) · [Migrazione della configurazione](https://github.com/hpr/warmswitch/commit/605922fd3b209bce6b3685bcb6b688687b00ee7f)
