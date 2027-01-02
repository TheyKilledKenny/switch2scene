---
slug: "ounce-pack"
title: "Ounce-Pack 0.2.0 riunisce gli strumenti per kaiHEN"
description: "Una raccolta non ufficiale per organizzare e aggiornare homebrew e plugin sulla microSD. Non include il metodo di accesso iniziale a kaiHEN."
date: "2027-01-02"
category: homebrew
projects: ["ounce-pack"]
sources: ["https://github.com/stevSTANY/Ounce-Pack","https://github.com/stevSTANY/Ounce-Pack/commit/110c1e4ac619156164724ed773f56996aa33f2d9","https://github.com/stevSTANY/Ounce-Pack/blob/110c1e4ac619156164724ed773f56996aa33f2d9/README.md","https://github.com/stevSTANY/Ounce-Pack/releases/tag/0.2.0"]
cover: "images/covers/news/ounce-pack.svg"
coverAlt: "Ounce-Pack — Gestione di homebrew e plugin"
---

**Ounce-Pack** è una raccolta non ufficiale di strumenti per Switch 2 preparata da stevSTANY. L'idea è organizzare sulla microSD il software necessario per utilizzare e aggiornare gli homebrew (applicazioni non ufficiali) e i plugin, evitando di dover cercare ogni componente separatamente. La revisione **0.2.0** è stata registrata nei sorgenti il 2 gennaio alle 13:03 italiane.

Il pacchetto riunisce **kaiHEN** (l'ambiente per eseguire software non ufficiale), Ultrahand (menu sovrapposto ai giochi), Ounce-clk e Ounce-Monitor (frequenze, ventola e informazioni di sistema), hpak (gestore pacchetti), Checkpoint (backup dei salvataggi) e altri strumenti. Un'app dedicata controlla le versioni e propone gli aggiornamenti.

Non è un jailbreak autonomo: serve già un metodo compatibile per avviare kaiHEN. L'autore indica il firmware 23.0.1 esatto e kaiHEN 1.0.0. Non è un pacchetto ufficiale del team kaiHEN e GitHub elenca nella release 0.2.0 del 2 gennaio, alle 13:03:47 italiane, lo ZIP per la microSD, lo ZIP dei sorgenti e il programma NRO; non risultano prove complete su hardware. Prima di intervenire sulla scheda è importante conservare una copia dei file e dei salvataggi.

## Approfondimento tecnico

Il progetto usa un elenco dei componenti con versioni, destinazioni e hash SHA-256. L'app distingue versioni più recenti, build diverse e versioni sconosciute; la revisione 0.2.0 migliora anche il riconoscimento e lo spostamento delle applicazioni già presenti. La documentazione descrive il controllo degli hash, la conservazione delle impostazioni modificate e il ripristino dei file in caso di installazione fallita. Sono presenti test per PC: non equivalgono a un collaudo completo su console.

Il componente KaiHEN Reload richiede una variante modificata di kaiHEN 1.0.0; un aggiornamento ufficiale può rimuovere questa modifica. Il WebFile Manager incluso è una build modificata senza password, perciò l'accesso alla microSD e ai salvataggi può essere esposto agli altri dispositivi della rete. Il pacchetto non blocca da solo i server Nintendo. Restano i rischi di sovrascrittura dei file, danni alla NAND e ban; la verifica degli hash non dimostra l'affidabilità del software. Non sono inclusi giochi, chiavi o firmware secondo la documentazione del progetto.

**Integrazione del 2 gennaio 2027:** verificati i metadati della release e l'elenco dei pacchetti; restano da verificare i risultati su hardware.
