---
slug: "versionforge-210-backup-aggiornamenti"
title: "VersionForge 2.1.0: torna alla versione originale dei giochi"
description: "Backup degli aggiornamenti su microSD e ripristino successivo per giochi Switch e Switch 2."
date: "2026-12-06"
category: homebrew
featured: false
projects: ["versionforge","versionforge-fork","versionforge-plus","versionforge-not-spectre"]
sources: ["https://github.com/MaxLiebe/VersionForge/releases/tag/v2.1.0","https://github.com/MaxLiebe/VersionForge","https://github.com/jasdhfafdsf-web/VersionForge/releases/tag/v2.4.0","https://github.com/jasdhfafdsf-web/VersionForge/commit/5b5d239c013e9714937e037dd0eee4e2fe81b26e","https://github.com/MaxLiebe/VersionForge/commit/f9654176e8a380ac93d0d275887c3e555841ccdd","https://github.com/MaxLiebe/VersionForge/commit/d0e407156305a10dfafe691d51259b555395a20d","https://github.com/jasdhfafdsf-web/VersionForge/releases/tag/v2.7.1","https://github.com/hellmew/VersionForge/releases/tag/v2.7.1-nsp.7","https://github.com/not-spectre/VersionForge/releases/tag/v2.8.1","https://github.com/not-spectre/VersionForge/commit/ef772c3b6799acdb277017a3a16ad8770dd35932"]
cover: "images/covers/news/versionforge-210-backup-aggiornamenti.svg"
coverAlt: "VersionForge 2.1.0 — Backup e ripristino"
---

Il 6 dicembre è arrivato VersionForge 2.1.0, un homebrew di Amalox per Switch 2 con kaiHEN. L'idea è poter tornare alla versione base di un gioco già installato senza perdere definitivamente il suo aggiornamento.

## Aggiornamenti da conservare

L'app salva sulla microSD i contenuti e i metadati dell'aggiornamento installato, quindi lo rimuove dalla console. In seguito può ripristinarlo dal backup. Supporta giochi Switch e Switch 2 installati sulla nuova console, ma non gira sulla Switch originale. Può anche azzerare il requisito di versione minima di avvio per un titolo già riportato alla versione precedente.

La 2.1.0 sposta i backup fuori dalla cartella del menu homebrew e migra automaticamente quelli della serie 2.0.x senza sovrascrivere i file già presenti.

## Requisiti e limiti

Serve kaiHEN funzionante e spazio sufficiente sulla microSD. Il firmware esatto non è dichiarato. I salvataggi creati con versioni recenti potrebbero non funzionare con la 1.0.0: conservatene una copia indipendente. L'app non può modificare il titolo host mentre è in uso né eliminare tutte le restrizioni imposte da Nintendo. Non è un downgrade del firmware o un nuovo exploit. Le funzionalità sono documentate dall'autore, non verificate da test indipendenti.

## Aggiornamento del 7 dicembre: il fork 2.4.0

Il fork di jasdhfafdsf-web aggiunge l'installazione di aggiornamenti personali trasferiti dal PC sulla microSD, oltre al ripristino dei backup creati dall'app. Accetta NSP o cartelle estratte, non NSZ; verifica la corrispondenza con il gioco e lo spazio libero. L'opzione è prevista per titoli senza aggiornamento installato. Il file sorgente sulla scheda viene conservato.

La [release 2.4.0](https://github.com/jasdhfafdsf-web/VersionForge/releases/tag/v2.4.0) contiene il NRO, ma l'autore dichiara che la build non è ancora stata confermata su console. Non va confusa con una nuova release dell'upstream MaxLiebe. Il README descrive anche la gestione dell'avviso di aggiornamento, che modifica la lista versioni della console: non elimina tutte le restrizioni Nintendo. Backup dei salvataggi consigliato; firmware minimo non dichiarato.

## Integrazione del 7 dicembre: upstream 2.2.0 e 2.3.0 nei sorgenti

Due commit di Amalox del 6 dicembre documentano novità del progetto originale. La 2.2.0 distingue i giochi bloccati dalla blacklist Nintendo da quelli con file mancanti e conserva nome e versione dei giochi fisici dopo il downgrade. La 2.3.0 introduce un'opzione per nascondere la normale notifica di aggiornamento, salvando una copia della lista versioni prima di modificare la voce del gioco. La connessione ai server Nintendo può ripristinare l'avviso. Non modifica la blacklist e non garantisce l'avvio di titoli bloccati. Si tratta di versioni nei sorgenti, non di nuove release binarie verificate; nessun test indipendente.

## Aggiornamento dell'8 dicembre — VersionForge fork 2.7.1

La release dell'8 dicembre corregge un errore durante il backup dei DLC: riserva lo spazio in anticipo, ritenta le scritture, divide i file da 4 GB in su per FAT32 e consente di riprendere le copie già avviate. È il fork, non l'upstream MaxLiebe. La build è riuscita ma l'autore dichiara che non è stata confermata su console. Usare solo contenuti propri e conservare copie dei salvataggi.

## Aggiornamento del 2 gennaio 2027 — Due varianti ampliano la gestione degli aggiornamenti

VersionForge è un'app non ufficiale per Switch 2 che aiuta a conservare e ripristinare gli aggiornamenti dei giochi già posseduti. Il fork (variante indipendente del progetto) di not-spectre, derivato da quello di jasdhfafdsf-web, ha pubblicato la **2.8.1** alle 16:00 italiane del 2 gennaio. Consente di applicare nuovamente la funzione che nasconde l'avviso di aggiornamento anche quando la lista delle versioni sembra già aggiornata.

La versione incorpora anche novità di VersionForge+ di hellmew, la cui release 2.7.1-nsp.7 risale al 28 dicembre: gestione e rimozione dei DLC (contenuti aggiuntivi) installati, riconoscimento più accurato delle licenze e backup locali. Non è un aggiornamento dell'originale di MaxLiebe. Entrambe le release elencano un file NRO, cioè l'applicazione avviabile dal menu homebrew. Per eseguirla occorre kaiHEN, l'ambiente per software non ufficiale su Switch 2, già attivo, e spazio sufficiente sulla microSD.

### Approfondimento tecnico

La 2.8.1 permette di riscrivere la voce della lista versioni con un timestamp aggiornato. Non è una rimozione della blacklist Nintendo né una garanzia che tutti gli avvisi scompaiano. VersionForge+ 2.7.1-nsp.7 distingue le licenze DLC legate all'account o alla scheda di gioco virtuale mediante l'identificatore dei diritti NCA, con fallback agli elenchi dei ticket. Il fork dichiara inoltre modifiche alla gestione dei metadati dei contenuti Switch 2 e delle versioni minime di avvio, e supporto ai backup su exFAT oltre 4 GiB. La documentazione di hellmew cita prove su firmware 23.0.1 per precedenti modifiche alla gestione delle versioni, non un collaudo di tutte le funzioni della 2.8.1.

Le funzioni scrivono dati di sistema e rimuovono contenuti: conservare copie indipendenti dei salvataggi e usare solo i propri contenuti. La rimozione di un DLC può rendere incompatibili i progressi che lo utilizzano. Non abbiamo scaricato o collaudato i binari; non è dimostrato supporto per firmware ulteriori.

[VersionForge+ 2.7.1-nsp.7](https://github.com/hellmew/VersionForge/releases/tag/v2.7.1-nsp.7) · [Fork not-spectre 2.8.1](https://github.com/not-spectre/VersionForge/releases/tag/v2.8.1) · [Modifica 2.8.1](https://github.com/not-spectre/VersionForge/commit/ef772c3b6799acdb277017a3a16ad8770dd35932)
