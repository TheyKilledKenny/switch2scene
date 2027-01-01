---
slug: "jksv-bacan"
title: "JKSV BACÁN porta i salvataggi da un launcher all’altro su Switch 2"
description: "Il fork non ufficiale di JKSV promette di riunire le partite della console e dei launcher, con backup locali e cloud. Il file NRO è disponibile, ma i primi riscontri sono contrastanti."
date: "2027-01-01"
category: homebrew
featured: false
projects: ["jksv-bacan","jksv-ns2"]
sources: ["https://www.reddit.com/r/switch2hacks/comments/1yyhail/jksv_bacan_for_switch_2_back_up_and_move_your/","https://github.com/ohquebacan/JKSV-BACAN","https://github.com/ohquebacan/JKSV-BACAN/blob/f02a90740b9e380e126c961c50c97b04bf84eaf8/README.MD","https://github.com/ohquebacan/Aplicaciones/releases/tag/1.0","https://github.com/Aster145/JKSV-NS2","https://github.com/Aster145/JKSV-NS2/releases/tag/v1.0.2"]
cover: "images/covers/news/jksv-bacan.svg"
coverAlt: "JKSV BACÁN — Salvataggi tra launcher"
---

Passare da un launcher all’altro senza ricominciare il gioco: è l’obiettivo di **JKSV BACÁN**, fork non ufficiale del gestore di salvataggi di J-D-K. Il 1° gennaio italiano il progetto è stato presentato alla community di Switch 2. Non si tratta di un aggiornamento del JKSV originale.

## Salvataggi locali e cloud

Secondo l’annuncio, l’app riunisce i salvataggi dei giochi Switch 1 e Switch 2 e quelli che diversi launcher conservano sulla microSD. L’autore cita OQB Updater, nx2-flow, N Launcher, FluFiNX2 e NX2 BreRun. Dichiara inoltre il trasferimento tra launcher, backup su SD o su Google Drive e WebDAV, e una copia preventiva prima di sostituire i dati.

Il README dei sorgenti descrive la sincronizzazione cloud e le copie preventive, ma non costituisce da solo una verifica delle funzioni specifiche per Switch 2. Non è stato effettuato un test hardware.

## Il download esiste, ma attenzione alle versioni

L’archivio di distribuzione Aplicaciones contiene il file `JKSV-BACAN-NS2.nro` (22.762.784 byte), aggiunto il 1° gennaio alle 00:36 italiane. Il tag contenitore 1.0 è precedente e non identifica necessariamente la versione dell’app. Il firmware minimo non è dichiarato; nella discussione si cita un test con kaiHEN 1.0.0, mentre un utente riferisce che sia BACÁN sia JKSV-NS2 tornano subito al menu.

Prima di spostare o ripristinare partite importanti, conservare copie indipendenti. Non si possono garantire compatibilità universale, sicurezza dei servizi cloud o assenza di perdita dei dati.

## JKSV-NS2 è un progetto distinto

Il porting di Aster145 per kaiHEN dispone di una propria release 1.0.2, pubblicata il 1° dicembre 2026 alle 16:21 italiane. Permette backup su SD, ripristino e trasferimenti via FTP; l’aggiornamento introduce la selezione della lingua di sistema e 16 pacchetti linguistici. Sono presenti NRO, ZIP e sorgenti. Non va confuso con BACÁN né con il suo supporto dichiarato ai launcher.

- [Annuncio originale BACÁN](https://www.reddit.com/r/switch2hacks/comments/1yyhail/jksv_bacan_for_switch_2_back_up_and_move_your/)
- [Repository e sorgenti BACÁN](https://github.com/ohquebacan/JKSV-BACAN)
- [Distribuzione BACÁN](https://github.com/ohquebacan/Aplicaciones/releases/tag/1.0)
- [Release JKSV-NS2 1.0.2](https://github.com/Aster145/JKSV-NS2/releases/tag/v1.0.2)
