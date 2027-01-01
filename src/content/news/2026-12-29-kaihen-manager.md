---
slug: "kaihen-manager"
title: "KaiHEN Manager 3.3.0: catalogo, Sphaira e SW2Transfer direttamente dalla console"
description: "Le nuove release aggiungono un catalogo aggiornabile di plugin e fork, la gestione del menu homebrew e delle app essenziali. Il programma resta una beta."
date: "2026-12-29"
category: homebrew
projects: ["kaihen-manager","kaihen-updater"]
sources: ["https://github.com/kusan-reveur/kaihen-manager","https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.3.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.2.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.1.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.0.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.3.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.2.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.1.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.0.0","https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.0.2","https://github.com/kusan-reveur/kaihen-catalog","https://github.com/kusan-reveur/kaihen-manager/commit/d09e35178c9a817ab91fb65a175b77472b2d7961","https://github.com/kusan-reveur/kaihen-manager/commit/a886a404da2200809b1d8df911459ae6f0c3488f","https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.5.0","https://github.com/kusan-reveur/kaihen-manager/commit/ebb2278fbda46e7caafb9802bdc1b4a439d4f58a","https://github.com/kusan-reveur/kaihen-manager/commit/65e14729f16ec662ebf15de028b6604750788017","https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.6.0","https://github.com/kusan-reveur/kaihen-manager/commit/bff513162fff4b4eef395b0341e93f8aee7d1d5f","https://github.com/kusan-reveur/kaihen-manager/commit/8e76c37fd0c74789c6143c5cf7704fc72f9623ac","https://github.com/kusan-reveur/kaihen-manager/commit/87460db708d60942ed512b9e2699d52931ac529a","https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.7.0","https://github.com/kusan-reveur/kaihen-manager/commit/2dcc2899e50846a54d2436588ce6a9caf1fff6f1"]
cover: "images/covers/news/kaihen-manager.svg"
coverAlt: "KaiHEN Manager 2.3.0 — Versioni, backup e plugin"
---

Il 29 dicembre kusan-reveur ha pubblicato KaiHEN Manager 2.3.0, un fork indipendente di kaiHEN Updater di ouncebrew. Il progetto amplia il semplice aggiornamento di kaiHEN con la scelta delle versioni e dei fork, il ripristino delle copie precedenti e una schermata dedicata ai plugin. Su GitHub è disponibile il file `kaihen-manager.nro`.

## Un centro di gestione per kaiHEN

Il programma mostra le note di release prima dell'installazione e conserva copie dei file di kaiHEN. La ricarica senza riavvio è disponibile soltanto quando entrambe le versioni coinvolte supportano l'hot reload. Il gestore legge inoltre la blacklist locale per informare l'utente sulle restrizioni già presenti: non la modifica.

Con la 2.1.0 e la 2.2.0 è arrivata la gestione dei plugin, con avvio, arresto, riavvio e controllo dell'avvio automatico a seconda della build di kaiHEN. Le note indicano che la release ufficiale 20261201.1 non offre i comandi di avvio e arresto a caldo. La 2.3.0 mostra anche il numero di versione dei plugin che lo dichiarano, ma non ne ricerca automaticamente gli aggiornamenti.

## Beta, non un nuovo jailbreak

Switch 2 con kaiHEN e hbmenu già funzionanti. Firmware di riferimento della scena: 23.0.1; il README non indica un firmware numerico testato per questo programma. Nessun supporto dimostrato per 23.5.0 o 23.6.0. Software beta: l'autore riferisce che la 2.0.0 funziona sulla propria console; la schermata plugin delle versioni successive non è stata verificata su hardware. Rischi di brick, ban e perdita di dati; i backup interni non comprendono i plugin. Il README segnala inoltre che Ultrahand richiede kaiHEN 1.0.0, non ancora pubblicato: la presenza di una voce nel menu non dimostra che l'overlay sia utilizzabile. Non abbiamo effettuato test indipendenti su console. Conservare una copia separata della microSD prima di modificare i file.

[Release 2.3.0](https://github.com/kusan-reveur/kaihen-manager/releases/tag/2.3.0) · [Documentazione](https://github.com/kusan-reveur/kaihen-manager)

## Aggiornamento del 30 dicembre 2026 — Dal gestore di aggiornamenti al catalogo delle app

Tra la notte del 29 e la mattina del 30 dicembre il progetto ha pubblicato diverse release, fino alla **3.3.0** (04:44 UTC), con un NRO disponibile. Dalla 3.0.0 il catalogo dei plugin e dei fork viene letto da un repository separato: nuovi elementi possono comparire senza aggiornare Manager. Il primo plugin proposto è Discord Activity. Il catalogo non certifica la sicurezza del codice di terzi.

La 3.1.0 aggiunge Sphaira, anche come menu homebrew sostitutivo, e conserva la scelta durante gli aggiornamenti di kaiHEN. La 3.2.0 aggiunge SW2Transfer; la 3.3.0 permette di aprire entrambe le app dalla lista e ricorda di controllare la compatibilità dell’autoloader prima di riavviare. Dalla 3.0.2 vengono conservati tre backup invece di cinque: quelli più vecchi possono essere eliminati automaticamente.

L’autore avverte che si tratta di software beta e che le nuove funzioni della 3.0.0 erano state provate su PC, non ancora confermate su console. Non è un nuovo exploit e richiede kaiHEN già funzionante. SW2Transfer va protetto con password; l’installazione di componenti di terzi e il collegamento online comportano rischi per dati, console e account.

[Fonte 1](https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.3.0) · [Fonte 2](https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.2.0) · [Fonte 3](https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.1.0) · [Fonte 4](https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.0.0) · [Fonte 5](https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.0.2) · [Fonte 6](https://github.com/kusan-reveur/kaihen-catalog)

## Aggiornamento del 30 dicembre 2026 — Una sezione dedicata agli autoloader

Il commit del 30 dicembre aggiunge al catalogo del gestore una categoria dedicata alle applicazioni che preparano gli autoloader di kaiHEN. Il codice installa l'applicazione di gestione, non aggiorna automaticamente l'entrypoint: l'operazione effettiva dipende dall'app selezionata. Il Makefile indica 3.4.0, ma la release pubblica più recente verificata è ancora 3.3.0. Non è un nuovo metodo di jailbreak e non dimostra supporto a firmware successivi.

[Fonte 1](https://github.com/kusan-reveur/kaihen-manager/commit/d09e35178c9a817ab91fb65a175b77472b2d7961)

## Aggiornamento del 30 dicembre 2026 — Più informazioni nel catalogo

Un secondo commit del 30 dicembre introduce una schermata Info per app e plugin, con descrizioni, posizione, suggerimenti del catalogo e note di release. Corregge anche il riconoscimento di Sphaira quando è presente soltanto come menu. Si tratta di codice in sviluppo, non di una nuova release verificata.

[Fonte originale](https://github.com/kusan-reveur/kaihen-manager/commit/a886a404da2200809b1d8df911459ae6f0c3488f)

## Aggiornamento del 30 dicembre 2026 — La 3.5.0 permette di tornare a versioni precedenti di app e plugin

Alle 23:01 italiane del 30 dicembre è stata pubblicata la 3.5.0, con il file NRO elencato nella release. Dalla schermata Info si possono scegliere anche versioni precedenti delle app e dei plugin. La lista rileva ora i plugin che si arrestano spontaneamente e mostra gli avvisi in giallo. L’autore riferisce che su una console il ritorno di Discord Activity da s2.3 a s2.2 ha ripristinato il funzionamento: un riscontro circoscritto, non una garanzia per tutti i plugin. Sono dichiarati anche test di aggiornamento da versioni precedenti su computer.

La gestione dei plugin richiede una build compatibile, tra cui kaiHEN ufficiale 1.0.0. Il programma resta sperimentale; non sono stati verificati indipendentemente il binario o il firmware minimo.

[Release originale](https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.5.0) · [Fonte 1](https://github.com/kusan-reveur/kaihen-manager/commit/ebb2278fbda46e7caafb9802bdc1b4a439d4f58a) · [Fonte 2](https://github.com/kusan-reveur/kaihen-manager/commit/65e14729f16ec662ebf15de028b6604750788017)

## Aggiornamento del 31 dicembre 2026 — Il catalogo evita le versioni problematiche

La **3.6.0**, pubblicata alle 00:54 italiane del 31 dicembre, introduce una lista di versioni di app e plugin con problemi noti. Il gestore propone una versione alternativa e mostra il motivo dell'avviso; resta possibile selezionare manualmente anche la versione segnalata. Il primo caso è Discord Activity 1.1.10-s2.3, che secondo le note si arresta spontaneamente con kaiHEN 1.0.0.

La release elenca il file `kaihen-manager.nro`. L'autore riferisce che la selezione della versione è stata provata su PC con l'elenco reale di GitHub; una build di prova è stata inviata a una console, ma non è documentato quali funzioni siano state effettivamente testate. La lista non costituisce una certificazione di compatibilità o sicurezza. Il programma resta una beta, richiede kaiHEN già attivo e non dimostra supporto a firmware più recenti.

[Release 3.6.0](https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.6.0) · [Codice della modifica](https://github.com/kusan-reveur/kaihen-manager/commit/bff513162fff4b4eef395b0341e93f8aee7d1d5f) · [Note sui test](https://github.com/kusan-reveur/kaihen-manager/commit/8e76c37fd0c74789c6143c5cf7704fc72f9623ac)

## Aggiornamento del 31 dicembre 2026 — KaiHEN Manager 3.7.0: supporto al proxy in sviluppo

Il commit del 31 dicembre porta il numero di versione a 3.7.0 e documenta il supporto alle impostazioni proxy di Internet della console. L'obiettivo è rispettare la configurazione della rete durante le richieste del gestore. La documentazione indica il supporto alla sola autenticazione Basic; Digest e NTLM non sono supportati. L'autore non ha ancora confermato il funzionamento su console con un proxy valido. Una prova con un indirizzo non valido non ha dimostrato che le richieste passassero dal proxy, mentre l'aggiornamento con il proxy disattivato ha funzionato.

Non consideratelo una garanzia di isolamento della rete o di protezione da aggiornamenti e ban: la funzione rimane da verificare. La 3.7.0 è nei sorgenti e la release pubblica più recente resta la 3.6.0.

[Fonte 1](https://github.com/kusan-reveur/kaihen-manager/commit/87460db708d60942ed512b9e2699d52931ac529a)

## Aggiornamento del 1° gennaio 2027 — La 3.7.0 è disponibile

Alle 17:46 italiane è stata pubblicata la release 3.7.0, con `kaihen-manager.nro` elencato. Le note confermano che i controlli degli aggiornamenti e i download utilizzano il proxy configurato nelle impostazioni Internet della console, se attivo; inoltre il programma indica kusan-reveur come autore. Restano valide le limitazioni già documentate e la natura beta: la prova specifica su console con proxy valido non è confermata indipendentemente e il proxy non garantisce protezione da ban o aggiornamenti.

[Release 3.7.0](https://github.com/kusan-reveur/kaihen-manager/releases/tag/3.7.0) · [Documentazione](https://github.com/kusan-reveur/kaihen-manager/commit/2dcc2899e50846a54d2436588ce6a9caf1fff6f1)
