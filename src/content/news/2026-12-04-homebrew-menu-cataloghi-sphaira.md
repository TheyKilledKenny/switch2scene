---
slug: "homebrew-menu-cataloghi-sphaira"
title: "Homebrew menu e cataloghi: Sphaira, HOME, Cheese e Brewstore"
description: "Nuove interfacce e distribuzione dei pacchetti: dal mouse Joy-Con ai gruppi virtuali."
date: "2026-12-04"
category: homebrew
featured: true
projects: ["hbmenu-home","sphaira","brewstore","iz2s-cheese","hpak","screentester-ounce","ounce-hbmenu-herxayah"]
sources: ["https://github.com/NoelleTGS/Switch2-HBmenu-Home","https://github.com/ImDella/Switch2-HBmenu-Home/releases/tag/v2.1.0","https://github.com/NaGaa95/sphaira/releases/tag/1.1.2","https://github.com/HerXayah/brewstore/releases/tag/1.4.0","https://github.com/byizmysh/iz2s-cheese/releases/tag/v0.9.0","https://github.com/ouncebrew/hpak-repo/pull/3","https://github.com/syboxez/ScreenTester-Ounce/releases/tag/0.0.1","https://github.com/dadadush/switch2-homebrew-catalog","https://github.com/MarioMasta64/switch2-homebrew-catalog","https://github.com/NaGaa95/sphaira/pull/517","https://github.com/BluBallZ/switch2homebrew-hpak","https://github.com/fsmirne/ns2-homebrew-store","https://github.com/byizmysh/iz2s-cheese/releases/tag/v1.0","https://github.com/byizmysh/iz2s-cheese/commit/f681fe5833c4345ef0dc6ee0f31804d5f9e14943","https://github.com/ouncebrew/hpak/releases/tag/1.0.1","https://github.com/ouncebrew/hpak/pull/3","https://github.com/ouncebrew/hpak/commit/ba263f66410c540263de65b866b274dab192c2f1","https://github.com/NaGaa95/sphaira/releases/tag/1.1.7","https://github.com/NaGaa95/sphaira/commit/b2a7e3c19265eea1ff7dcf73d6c8350db36046fc","https://github.com/NaGaa95/sphaira/commit/08f210774fd25e98af8cda7926b0373f7e6710d1","https://github.com/NaGaa95/sphaira/releases/tag/1.1.8","https://github.com/HerXayah/ounce-hbmenu","https://github.com/HerXayah/ounce-hbmenu/releases/tag/build-279b98550829cb7dc9fdb300499d47c667154722","https://github.com/HerXayah/ounce-hbmenu/releases/tag/build-5479d73ca5596be0778b3ec998ce5aff51758b19","https://github.com/HerXayah/ounce-hbmenu/commit/279b98550829cb7dc9fdb300499d47c667154722","https://github.com/HerXayah/ounce-hbmenu/commit/5479d73ca5596be0778b3ec998ce5aff51758b19","https://github.com/BluBallZ/switch2homebrew-hpak/commit/32defe57c2faf83168477dd7b85935bce5d3d3da","https://github.com/ouncebrew/hpak/releases/tag/1.0.2","https://github.com/ouncebrew/hpak/releases/tag/1.0.3","https://github.com/ouncebrew/hpak/compare/1.0.1...1.0.2","https://github.com/ouncebrew/hpak/compare/1.0.2...1.0.3"]
cover: "images/covers/news/homebrew-menu-cataloghi-sphaira.svg"
coverAlt: "Homebrew e cataloghi — Cheese e distribuzione"
---

Il menu homebrew serve ad avviare applicazioni amatoriali sulla console; un catalogo ne elenca i pacchetti, mentre un gestore come hpak consente di scaricarli e aggiornarli. Le interfacce e i cataloghi citati qui sono progetti distinti, con requisiti e disponibilità propri.

Switch2-HBmenu-Home introduce carosello, griglia e gruppi virtuali senza spostare i file NRO. Il 4 dicembre sono state aggiunte scorciatoie a HPAK e OunceShell. Il repository NoelleTGS non distribuisce release; il README rimanda al progetto ImDella, dove esiste una release 2.1.0 del 28 novembre. Non confondete quella build con i commit più recenti.

Sphaira 1.1.2 (3 dicembre) aggiunge mouse Joy-Con, gestione dei giochi, esportazione USB, nuove cartelle FTP/MTP e il catalogo aggiornato Brewstore. Brewstore 1.4.0 è disponibile dal 2 dicembre.

IZ2S Cheese 0.9.0 aggiunge pacchetti ZIP con risorse, catalogo automatico e riconoscimento di rebuild della stessa versione. Il 4 dicembre sono stati aggiornati gli asset per correggere un crash durante l'estrazione IZA.

HPAK ha integrato ScreenTester-Ounce il 3 dicembre: il progetto risale al 14 novembre e permette di individuare pixel difettosi con schermate a colori, senza garanzia di ripararli.

## Aggiornamento dell'11 dicembre

Il catalogo comunitario di dadadush offre un feed IZSTORE4 per Cheese 0.9.0 e successivi, con pacchetti ZIP e risorse, limite di 512 MiB per file e metadati SHA-256 per archivio e NRO. Il README dichiara controlli orari delle release GitHub. I feed precedenti restano disponibili per le versioni meno recenti di Cheese. Il repository MarioMasta64 rimanda al catalogo dadadush: non è una seconda novità indipendente.

## Aggiornamento del 29 dicembre 2026 — Sphaira sperimenta il riavvio di kaiHEN dal menu

Una proposta del 28 dicembre aggiunge al menu avanzato di Sphaira la possibilità di ricaricare kaiHEN senza spegnere la console. L’autore riporta una prova con la variante Chlorine.

La proposta 517 è ancora aperta. Il test su una singola configurazione non certifica la compatibilità con tutte le versioni di kaiHEN.

[Fonte 1](https://github.com/NaGaa95/sphaira/pull/517)

## Aggiornamento del 29 dicembre 2026 — Il catalogo Switch2Homebrew arriva in hpak

Il progetto di BluBallZ converte le schede nel formato libget accettato da hpak. Il conteggio pubblicato è di 72 pacchetti installabili e 65 icone. Il totale delle schede sul sito di partenza è quindi un indicatore diverso dal numero di programmi disponibili in hpak.

Il progetto prevede un aggiornamento giornaliero. Altri cataloghi seguono regole proprie. Lo store di ns2-homebrew-manager consulta GitHub e GitLab ogni sei ore, mentre il catalogo IZSTORE4 per Cheese 0.9.0 e successivi accetta file fino a 512 MiB.

[Fonte 1](https://github.com/BluBallZ/switch2homebrew-hpak) · [Fonte 2](https://github.com/fsmirne/ns2-homebrew-store) · [Fonte 3](https://github.com/dadadush/switch2-homebrew-catalog)

## Aggiornamento del 29 dicembre 2026 — Cheese 1.0 sceglie anche le versioni precedenti

Cheese 1.0, pubblicato il 28 dicembre, permette di scegliere una versione precedente di un homebrew e confermare il rollback. Il catalogo resta navigabile mentre vengono caricate le immagini e verificati i file; gli aggiornamenti normali non effettuano downgrade automatici. Il limite per download e singolo file estratto sale a 4 GiB meno un byte. La release contiene NRO, ZIP e checksum; funziona con IZ2S Platform e kaiHEN. Prima di tornare a una versione precedente, salvare una copia dei dati: i formati dei salvataggi potrebbero differire.

[Fonte originale e download](https://github.com/byizmysh/iz2s-cheese/releases/tag/v1.0).

## Aggiornamento del 30 dicembre 2026 — HPAK 1.0.1

Il gestore pacchetti di ouncebrew ha pubblicato la [versione 1.0.1](https://github.com/ouncebrew/hpak/releases/tag/1.0.1) il 29 dicembre alle 18:21 UTC, con file NRO disponibili. La [PR #3](https://github.com/ouncebrew/hpak/pull/3) corregge un blocco durante lo scorrimento verso l'alto, la perdita di richieste di caricamento delle icone e il doppio prefisso v nelle etichette delle versioni.

Un [commit successivo](https://github.com/ouncebrew/hpak/commit/ba263f66410c540263de65b866b274dab192c2f1) prepara inoltre modifiche per l'autoaggiornamento. Non va confuso con le funzionalità confermate nelle note della 1.0.1: il suo funzionamento su console non è ancora verificato. Il firmware specifico delle prove non è dichiarato.

## Aggiornamento del 30 dicembre 2026 — Sphaira 1.1.7: video hardware, dischi USB e hot reload

Il progetto originale NaGaa95 ha pubblicato la versione 1.1.7 il 29 dicembre alle 16:50 CET, con un archivio ZIP. Su Switch 2 arrivano le unità USB FAT32, exFAT e NTFS e la sezione Media con decodifica hardware H.264, VP8, VP9 e AV1 (richiede kaiHEN 20261201 o successivo). La ricarica di kaiHEN descritta nella proposta 517 è ora inclusa nella release e richiede una versione successiva a 20261201.1.

Su entrambe le generazioni della console è stata aggiunta la cancellazione dei salvataggi e l'esposizione delle partizioni interne in sola lettura tramite MTP per il backup. Prima di eliminare dati è consigliabile una copia separata. Il firmware numerico non è indicato nelle note di release; non abbiamo effettuato test indipendenti.

[Fonte 1](https://github.com/NaGaa95/sphaira/releases/tag/1.1.7)

## Aggiornamento del 31 dicembre 2026 — Sphaira prepara un centro di controllo per kaiHEN

Due commit del 31 dicembre aggiungono un menu per gestire i plugin, le mod LayeredFS, il pulsante di apertura del menu homebrew e i log. Le nuove opzioni richiedono kaiHEN 1.0.0 o successivo, salvo la funzione di reload già presente. Un secondo commit prepara l'aggiornamento della versione ufficiale di kaiHEN con controllo del pacchetto, backup dei file sostituiti e ripristino in caso di errore. Plugin, mod e configurazioni dovrebbero essere conservati. Sono novità nei sorgenti: la release pubblica più recente verificata è ancora 1.1.7 del 29 dicembre. Nessuna prova indipendente su console.

[Fonte originale 1](https://github.com/NaGaa95/sphaira/commit/b2a7e3c19265eea1ff7dcf73d6c8350db36046fc) · [Fonte originale 2](https://github.com/NaGaa95/sphaira/commit/08f210774fd25e98af8cda7926b0373f7e6710d1)

## Aggiornamento del 1 gennaio 2027 — Sphaira 1.1.8, kaiHEN dal menu

La nuova release del 1 gennaio rende disponibile il centro di controllo annunciato nei sorgenti: i plugin possono essere attivati, fermati o riavviati; dal pannello si gestiscono mod, log, report dei crash, impostazioni del menu homebrew e aggiornamento o ricarica di kaiHEN. Plugin e impostazioni richiedono kaiHEN 1.0.0 o successivo. Il menu permette anche di consultare i file RomFS ed ExeFS dei propri giochi. Corretti inoltre i bordi della finestra di reload e le frequenze CPU mostrate su Switch 2.

La release indica tre asset, ma l'elenco non è stato accessibile. Il firmware numerico non è indicato nelle note e non abbiamo effettuato prove indipendenti su console. Conservate un backup prima di aggiornare l'ambiente homebrew.

[Release ufficiale 1.1.8](https://github.com/NaGaa95/sphaira/releases/tag/1.1.8)

## Aggiornamento del 1 gennaio 2027 — Anche il fork di ounce-hbmenu gestisce i plugin

Il fork di HerXayah è distinto dal menu ufficiale ouncebrew e da Sphaira. Il 30 dicembre alle 19:56 italiane il progetto ha aggiunto controlli per avviare, fermare e riavviare i plugin con kaiHEN 1.0.0, oltre a una scelta per l'avvio automatico. Il menu riprende l'interfaccia HOME di ImDella e offre impostazioni grafiche alternative. La build del 1 gennaio alle 15:55 italiane aggiorna etichette e gestione dei file sulla microSD. Entrambe le build elencano hbmenu.nro, un archivio ZIP e un file di checksum. La documentazione include anche funzioni dipendenti dal fork okaihen, che non vanno confuse con il supporto garantito dal kaiHEN ufficiale.

Non abbiamo collaudato i pacchetti su console: il firmware preciso non è dichiarato. Prima di sostituire il menu, conservare una copia funzionante dei file.

[Build del 30 dicembre](https://github.com/HerXayah/ounce-hbmenu/releases/tag/build-279b98550829cb7dc9fdb300499d47c667154722) · [Build del 1 gennaio](https://github.com/HerXayah/ounce-hbmenu/releases/tag/build-5479d73ca5596be0778b3ec998ce5aff51758b19) · [Repository](https://github.com/HerXayah/ounce-hbmenu)

## Aggiornamento del 2 gennaio 2027 — Catalogo BluBallZ più rapido da aggiornare

Il 2 gennaio il catalogo comunitario di BluBallZ, utilizzabile con hpak (il gestore che scarica e aggiorna le applicazioni homebrew), ha migliorato l'aggiornamento dell'elenco: secondo l'autore si evitano circa un minuto di attesa e il download ripetuto di 12,4 MB di icone quando non cambiano. Non è una nuova versione del client hpak.

### Approfondimento tecnico

Il commit delle 13:36 italiane completa i campi licenza e changelog dei pacchetti nel feed: secondo l'autore, 262 voci incomplete provocavano altrettante richieste sequenziali con errore 404 nella libreria libget. I timestamp fissi delle voci ZIP permettono di mantenere invariato l'archivio delle icone e sfruttare la risposta HTTP 304 quando non cambia. Licenze non identificabili sono indicate come sconosciute. Il risparmio è una stima dell'autore, non un benchmark indipendente; serve un client hpak compatibile e non è indicato un firmware specifico per la modifica al catalogo.

[Fonte originale](https://github.com/BluBallZ/switch2homebrew-hpak/commit/32defe57c2faf83168477dd7b85935bce5d3d3da)

## Aggiornamento del 2 gennaio 2027 — HPAK 1.0.3: l'autoaggiornamento corregge la rimozione del launcher

HPAK è il gestore di pacchetti che permette di scaricare e aggiornare le app non ufficiali su Switch 2. La versione 1.0.2, pubblicata il 30 dicembre alle 21:22 italiane, introduce una nuova struttura per aggiornare anche HPAK stesso. La 1.0.3, pubblicata il 31 dicembre alle 01:54 italiane, corregge un problema che poteva eliminare il programma di avvio durante la pulizia delle vecchie copie. Entrambe le release elencano quattro asset; non abbiamo effettuato prove sulla console.

### Approfondimento tecnico

Il nuovo hpakldr prepara e avvia una copia separata del programma principale, in modo da sostituirla prima che sia in esecuzione. Il codice controlla l'intestazione NRO e conserva una copia del file sostituito in alcuni percorsi di aggiornamento. La 1.0.3 esclude il percorso del launcher dalle cancellazioni e rinuncia alla pulizia quando non può identificarlo. Questi controlli non garantiscono che ogni interruzione sia recuperabile. Firmware numerico dei test non dichiarato; serve un ambiente homebrew funzionante. Conservare una copia funzionante dei file.

[Fonte originale 1](https://github.com/ouncebrew/hpak/releases/tag/1.0.2) · [Fonte originale 2](https://github.com/ouncebrew/hpak/releases/tag/1.0.3) · [Fonte originale 3](https://github.com/ouncebrew/hpak/compare/1.0.1...1.0.2) · [Fonte originale 4](https://github.com/ouncebrew/hpak/compare/1.0.2...1.0.3)
