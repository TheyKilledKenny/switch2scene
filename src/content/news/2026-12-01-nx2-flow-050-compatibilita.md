---
slug: "nx2-flow-050-compatibilita"
title: "nx2-flow e nx2-layered cambiano marcia: più compatibilità, mod e backup compressi"
description: "Nuovo frontend GPU, compressione LZ4B e importanti progressi sui vincoli dei titoli ospitanti nelle release 0.5.0 e 0.2.0."
date: "2026-12-01"
category: loaders
featured: false
projects: ["nx2-flow", "nx2-layered", "kaihen"]
sources: ["https://github.com/Olmectron/nx2-flow/releases/tag/v0.4.0", "https://github.com/Olmectron/nx2-flow/releases/tag/v0.5.0", "https://github.com/Olmectron/nx2-layered/releases/tag/v0.1.5", "https://github.com/Olmectron/nx2-layered/releases/tag/v0.2.0"]
---

Olmectron non si ferma. In una sola giornata nx2-flow passa dal nuovo frontend grafico 0.4.0 alla release 0.5.0, mentre nx2-layered raggiunge la 0.2.0. La vera novità è il lavoro per ridurre i vincoli che finora limitavano l'avvio dei propri giochi attraverso LayeredFS.

## 🕹️ Una libreria in stile WiiFlow

La nuova interfaccia di nx2-flow è accelerata dalla GPU e punta a 60 FPS. Include 24 stili personalizzabili, cartelle, filtri per giochi Switch 1, Switch 2 e homebrew, puntatore Joy-Con 2, touchscreen e musica personalizzabile. Resta disponibile il renderer software. Si possono anche effettuare copie delle proprie cartucce in XCI o in cartelle estratte.

## 🔥 Il salto di compatibilità

Le versioni serali 0.5.0 e 0.2.0 adattano meglio le risorse del processo al gioco, anziché dipendere integralmente da quelle del titolo ospitante. Il changelog descrive supporto all'avvio di giochi Switch 1 a 32 bit anche in presenza di un titolo ospitante a 64 bit, e una gestione di alcuni servizi non disponibili che evita determinati arresti: le funzionalità corrispondenti possono però restare inutilizzabili.

Con il fork di kaiHEN previsto da queste release, gran parte dei file e delle mod resta nella sua posizione originale, riducendo le operazioni di spostamento e i tempi di ripristino. È possibile scegliere più mod contemporaneamente.

Restano vincoli importanti: i titoli nativi Switch 2 richiedono un ospitante della stessa generazione; dimensione dei salvataggi e contenuti aggiuntivi dipendono ancora dall'ospitante. Non è compatibilità universale.

## 💾 NUP compressi

Grazie al contributo di hellmew, il loader NUP supporta LZ4B: i dati vengono decompressi a blocchi mentre il gioco li richiede. Questo permette di mantenere sulla microSD file compressi. Non abbiamo ancora benchmark sufficienti per stabilire il risparmio medio o l'impatto sui caricamenti.

## ⚠️ Prima di aggiornare

Le nuove modalità senza spostamento dei file richiedono una build modificata di HEN abbinata esattamente alla base kaiHEN prevista. L'autore dichiara test su una console con il fork associato a Civ-Autoloader 1.5 e pochi giochi; il fork basato sulla release ufficiale 20261201 è stato compilato ma non ancora provato su console. La modalità NUP tradizionale non richiede tale fork. nx2-layered continua a richiedere exFAT.

I loader possono scambiare i salvataggi dei titoli ospitanti: conservate sempre backup indipendenti e completate il ripristino prima di cambiare versione. Usate esclusivamente copie dei giochi che possedete.
