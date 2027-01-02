---
slug: "libounce-gestione-file-lingua-giroscopio"
title: "libounce migliora le fondamenta dell'homebrew: file, lingue e giroscopio"
description: "Tre modifiche integrate il 4 dicembre riducono problemi nella gestione dei percorsi e delle lingue e aggiungono un helper PadPointer."
date: "2026-12-06"
category: homebrew
featured: false
projects: ["libounce"]
sources: ["https://github.com/ouncebrew/libounce/pull/19","https://github.com/ouncebrew/libounce/pull/22","https://github.com/ouncebrew/libounce/pull/8","https://github.com/ouncebrew/libounce","https://github.com/ouncebrew/libounce/pull/25","https://github.com/ouncebrew/kaihen/pull/78","https://github.com/ouncebrew/libounce/pull/26","https://github.com/ouncebrew/libounce/releases/tag/20261127"]
cover: "images/covers/news/libounce-gestione-file-lingua-giroscopio.svg"
coverAlt: "libounce — File, lingue e giroscopio"
---

Non tutti gli aggiornamenti importanti della scena Switch 2 arrivano sotto forma di un nuovo programma. Il 4 dicembre sono state integrate tre modifiche nella libreria **libounce**, una delle basi su cui gli sviluppatori costruiscono gli homebrew.

## File: evitare operazioni sul percorso sbagliato

La PR #19 corregge un problema nella conversione dei percorsi troppo lunghi. Prima, una stringa superiore alla lunghezza gestita dal servizio filesystem poteva essere troncata silenziosamente: in certi casi un'operazione finiva per interessare un file diverso da quello richiesto.

La correzione restituisce invece un errore esplicito, ENAMETOOLONG. L'autore ha riprodotto il problema e verificato il comportamento corretto su Switch 2 con kaiHEN 20261201, usando un salvataggio di prova. È un miglioramento concreto per file manager, strumenti di backup e programmi che costruiscono percorsi lunghi.

## Lingue e metadati dei giochi

La PR #22 modifica il confronto dei codici lingua, ignorando i byte che seguono il terminatore della stringa. Il problema era emerso su una console tedesca con firmware **23.0.1** e kaiHEN 20261128.1: Checkpoint poteva mostrare gli identificativi dei giochi al posto dei nomi e delle icone. La correzione è stata provata anche con test isolati su computer.

## PadPointer

La PR #8 integra un helper che usa il giroscopio per individuare l'uso di PadPointer. È uno strumento per gli sviluppatori, non una nuova interfaccia disponibile automaticamente in tutti gli homebrew.

Le tre PR risultano integrate nel repository. Questo non significa che le applicazioni già installate includano le correzioni: occorre attendere le build che adottano la libreria aggiornata.

## Aggiornamento del 19 dicembre 2026

Quanti fotogrammi mostra davvero un homebrew? La proposta **libounce #25**, aperta il 18 dicembre, completa la [PR #78 di kaiHEN](https://github.com/ouncebrew/kaihen/pull/78). Il problema è che diverse app condividono il processo del launcher. Con la modifica, la libreria può contare i fotogrammi presentati dalla singola app e un pannello come Status Monitor può leggerli.

L’autore riferisce prove con homebrew e N Launcher. Senza il componente corrispondente in kaiHEN, il contatore rimane inattivo. Entrambe le proposte sono ancora aperte.

## Aggiornamento del 29 dicembre 2026 — Un test a 720p per il ridimensionamento delle immagini

La proposta 26 per libounce permette agli sviluppatori di delegare al motore video della console operazioni come ritaglio, conversione e ridimensionamento delle immagini.

Nel test a 720p sul firmware 23.0.1 l’autore riporta circa 1,63 millisecondi contro i 30 della CPU. Il confronto riguarda una singola operazione grafica e non gli fps di un gioco. La proposta resta aperta.

[Fonte 1](https://github.com/ouncebrew/libounce/pull/26)

## Aggiornamento del 2 gennaio 2027 — Precisazione sui pacchetti per sviluppatori

libounce è la libreria di base usata per creare applicazioni non ufficiali per Switch 2. Per comprendere i requisiti degli strumenti di sviluppo, va ricordato che il pacchetto ufficiale del 27 novembre 2026 ha introdotto la compatibilità con il compilatore GCC 16. Non è una nuova release del 2 gennaio e non aggiunge una funzione direttamente utilizzabile dai giocatori.

### Approfondimento tecnico

La release 20261127 è costruita con devkitA64 r30 (GCC 16.1), aggiornando libstdc++ per le primitive di sincronizzazione C++ e introducendo auduOpenAudioInManager. Le note indicano compatibilità con i programmi GCC 15 salvo la modalità debug della libreria standard. L'API audio passa attraverso aud:u. Sono elencati due asset; le modifiche successive nei sorgenti non sono automaticamente incluse in questo pacchetto. Nessun test indipendente effettuato.

[Fonte originale 1](https://github.com/ouncebrew/libounce/releases/tag/20261127)
