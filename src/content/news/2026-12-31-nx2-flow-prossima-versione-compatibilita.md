---
slug: "nx2-flow-prossima-versione-compatibilita"
title: "nx2-flow prepara la prossima versione: più compatibilità e letture PC più rapide"
description: "Il manutentore accoglie cinque contributi per il prossimo aggiornamento, fra correzioni GPU, memoria, mod IPS e letture da PC. Restano proposte aperte, senza nuova release."
date: "2026-12-31"
category: loaders
projects: ["nx2-flow"]
sources: ["https://github.com/Olmectron/nx2-flow/pull/208","https://github.com/Olmectron/nx2-flow/pull/210","https://github.com/Olmectron/nx2-flow/pull/215","https://github.com/Olmectron/nx2-flow/pull/209","https://github.com/Olmectron/nx2-flow/pull/212","https://github.com/Olmectron/nx2-flow/pull/208#issuecomment-8241449416","https://github.com/Olmectron/nx2-flow/pull/210#issuecomment-8241448207","https://github.com/Olmectron/nx2-flow/pull/215#issuecomment-8241446942","https://github.com/Olmectron/nx2-flow/pull/209#issuecomment-8241446044","https://github.com/Olmectron/nx2-flow/pull/212#issuecomment-8241444772","https://github.com/Olmectron/nx2-flow/releases","https://github.com/Olmectron/nx2-flow/issues/213","https://github.com/Olmectron/nx2-flow/issues/213#issuecomment-8241425587"]
cover: "images/covers/news/nx2-flow-prossima-versione-compatibilita.svg"
coverAlt: "nx2-flow: prossima versione — Compatibilità e letture PC"
---

Il 31 dicembre, alle 03:08 italiane, Olmectron ha risposto a cinque proposte di modifica di nx2-flow annunciando di averle accolte per la prossima versione. È un segnale interessante per il game loader, ma le PR risultano ancora aperte: non c'è ancora una nuova release da scaricare né una conferma che il ramo pubblico includa tutte le modifiche.

## Più stabilità nei giochi

La proposta 208 interviene sulla gestione dei moduli caricati dinamicamente e su alcuni conflitti nella registrazione delle risorse GPU. L'opzione di recupero è sperimentale, per singolo gioco e disattivata di default. L'autore riporta circa 15 battaglie consecutive di Super Smash Bros. Ultimate senza crash con una build sperimentale precedente; la revisione proposta con il nuovo menu non è stata collaudata su console. Olmectron indica ulteriori modifiche per ridurre la memoria fissa occupata dal loader.

La proposta 210 corregge la misurazione della RAM in giochi che mappano direttamente la memoria fisica: l'autore riferisce verifiche con Cyberpunk 2077 Ultimate Edition su Switch 2 con firmware 23.0.1. Il manutentore dichiara di aver separato il nuovo indicatore dal rilevamento iniziale dell'heap.

Le proposte 209 e 212 mirano rispettivamente a far riconoscere alcune patch IPS nelle aree di allineamento dei moduli e a evitare accessi tardivi ai file delle impostazioni GPU. Sono riportati un test con Xenoblade Chronicles 3 e una prova di avvio di Fantasy Life i con una revisione precedente su firmware 20.0.0. Quest'ultimo dato riguarda una specifica configurazione, non una nuova compatibilità del jailbreak.

## Letture da PC più veloci, in via sperimentale

La proposta 215 introduce una lettura anticipata opzionale. L'autore ha misurato da 74 a 90 MB/s sul primo gigabyte di un titolo via Ethernet; il risultato non implica un aumento generalizzato del frame rate o dei tempi di caricamento. Olmectron dichiara che il test è stato aggiunto alla CI.

## Quale versione è disponibile?

La pagina delle release continua a mostrare la prerelease 0.9.2 del 23 dicembre e la stabile 0.8.2. Le nuove funzionalità descritte sono contributi in attesa della prossima distribuzione, non un aggiornamento già scaricabile. Non abbiamo effettuato test indipendenti. Utilizzare esclusivamente copie dei giochi posseduti e salvaguardare i salvataggi prima delle prove.

[GPU e moduli](https://github.com/Olmectron/nx2-flow/pull/208) · [Misurazione RAM](https://github.com/Olmectron/nx2-flow/pull/210) · [Letture PC](https://github.com/Olmectron/nx2-flow/pull/215) · [Patch IPS](https://github.com/Olmectron/nx2-flow/pull/209) · [Impostazioni NVN](https://github.com/Olmectron/nx2-flow/pull/212) · [Release ufficiali](https://github.com/Olmectron/nx2-flow/releases)

## Aggiornamento del 31 dicembre 2026 — Anche Mario Tennis Fever coinvolto

Il 29 dicembre un utente ha segnalato che Mario Tennis Fever si chiude prima della schermata iniziale con nx2-flow 0.9.2 e kaiHEN 20261219.1. Il log allegato riconduce il problema alla lettura di un file di configurazione dal thread del gioco durante il caricamento dinamico di un modulo. Alle 03:07 italiane del 31 dicembre Olmectron ha confermato che si tratta dello stesso tipo di problema affrontato nella PR 212: nella prossima versione prevede di leggere anticipatamente anche gli altri file coinvolti, comprese le impostazioni del driver e della tastiera. La issue 213 resta aperta; non è stata dimostrata una correzione pubblica o un avvio riuscito del titolo.

[Segnalazione originale](https://github.com/Olmectron/nx2-flow/issues/213) · [Risposta del manutentore](https://github.com/Olmectron/nx2-flow/issues/213#issuecomment-8241425587)
