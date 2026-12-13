---
slug: "kaihen-ips-patches"
title: "Patch IPS per kaiHEN: Persona e NieR puntano ai 60 FPS"
description: "Una raccolta di patch per Persona 3 Reload, Persona 5 Royal e NieR:Automata modifica limiti di frame rate, risoluzione e avvio."
date: "2026-12-07"
category: modding
featured: false
projects: ["kaihen-ips-patches","kaihen"]
sources: ["https://github.com/nyathea/kaihen-ips-patches","https://github.com/pawchive/kaihen-ips-patches"]
cover: "images/covers/news/kaihen-ips-patches.svg"
coverAlt: "Patch IPS per kaiHEN — Persona e NieR: frame rate e risoluzione"
---

Una nuova raccolta di patch IPS per kaiHEN è comparsa su GitHub tra il 6 e il 7 dicembre. L'autore nyathea propone modifiche mirate a tre giochi, senza un nuovo loader o exploit.

## Quali giochi sono interessati

- Persona 3 Reload 1.03: sblocco del limite a 60 FPS in portatile e salto delle schermate iniziali.
- NieR:Automata 1.0.3: limite a 60 FPS e risoluzione dock a 1600 × 900. L'autore precisa che nei suoi test i 60 FPS non sono sempre raggiunti.
- Persona 5 Royal 1.0.2: limite a 60 FPS, risoluzione dock a 1920 × 1080 e avvio rapido.

## Compatibilità

Le patch sono destinate alla cartella `sdmc:/kaihen/exefs_patches/`. Serve un ambiente kaiHEN compatibile; il firmware numerico non è indicato. Le versioni dei giochi sono quelle dichiarate nel README e non vanno estese ad altre build. Sbloccare il limite non garantisce prestazioni costanti: non sono disponibili benchmark indipendenti. Il repository è il riferimento per i file e la documentazione.

## Aggiornamento del 13 dicembre 2026

La raccolta di pawchive documenta anche una patch per rimuovere l'avviso di indisponibilità del browser Nintendo. Non è un nuovo exploit WebKit; firmware e test indipendenti non sono indicati.

[Documentazione originale](https://github.com/pawchive/kaihen-ips-patches).
