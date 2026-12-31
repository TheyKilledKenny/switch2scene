---
slug: "steamgrator-switch"
title: "Steamgrator porta la libreria Steam su Switch 2. Per giocare serve anche Wine"
description: "Steamgrator è un client amatoriale che permette di consultare la libreria Steam e scaricare i giochi su Switch 2. Per eseguire un titolo Windows sulla console serve un secondo progetto, Steamgrator Wine."
date: "2026-12-27"
category: homebrew
projects: ["steamgrator-switch"]
sources: ["https://github.com/marcussacana/Steamgrator-Switch","https://github.com/marcussacana/Steamgrator-Switch/commit/c2b4e2b7598f4978f56359e949b5ab09b4d00be3","https://github.com/marcussacana/Steamgrator-Wine","https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.0.19","https://www.reddit.com/r/switch2hacks/comments/1ytrmbj/a_steam_client_for_nintendo_switch_2/","https://github.com/marcussacana/Steamgrator-Switch/issues/1#issuecomment-8100950510","https://github.com/marcussacana/Steamgrator-Switch/pull/7","https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.1.1","https://github.com/marcussacana/Steamgrator-Switch/commit/eb1c73c27fc841adfe7244c44536d7935bd618ab","https://github.com/marcussacana/Steamgrator-Switch/commit/b85c47374eb3be9ee28e283245503559ff095d7b","https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.1.0","https://github.com/marcussacana/Steamgrator-Switch/commit/c0922613ea6268d3cc7d3df68f7af1529128f1d3","https://github.com/marcussacana/Steamgrator-Switch/commit/e8a6bbc648524bc936e4531e0868281c7c57c959","https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.2.0","https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.2.1"]
cover: "images/covers/news/steamgrator-switch.svg"
coverAlt: "Steamgrator Switch — La libreria Steam su console"
---

Steamgrator è un client amatoriale che permette di consultare la libreria Steam e scaricare i giochi su Switch 2. Per eseguire un titolo Windows sulla console serve un secondo progetto, Steamgrator Wine.

## La libreria Steam su console

Il client documenta accesso tramite QR, obiettivi e salvataggi cloud. Un programma facoltativo sul PC può dare accesso ai file dei giochi già installati. In questo caso è la console a elaborare le immagini, mentre il computer mette a disposizione i dati. Il codice del 26 dicembre corregge un problema audio nei giochi con un buffer breve.

## Che cosa serve

Servono una Switch 2 in grado di eseguire homebrew e giochi compatibili della propria libreria. Il progetto non specifica un firmware minimo.

Il client include componenti precompilati di cui non è disponibile il sorgente. Il proxy per PC non richiede autenticazione. Tenete conto dei rischi per la rete e per l’account prima di affidare il login a software di terze parti. Non abbiamo verificato direttamente prestazioni o compatibilità dei giochi.

[Documentazione del progetto](https://github.com/marcussacana/Steamgrator-Switch)

[Fonte 1](https://github.com/marcussacana/Steamgrator-Switch/commit/c2b4e2b7598f4978f56359e949b5ab09b4d00be3) · [Fonte 2](https://github.com/marcussacana/Steamgrator-Wine)

## Aggiornamento del 27 dicembre 2026 — Anteprima 1.0.19

La 1.0.19 è una versione preliminare. Sono disponibili sia il client completo sia un aggiornamento riservato a chi ha già la 1.0.18. La presenza del client non garantisce che un gioco Windows si avvii.

[Anteprima 1.0.19 su GitHub, 26 dicembre 2026](https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.0.19)

## Aggiornamento del 27 dicembre 2026 — Perché un gioco può fermarsi dopo il download

Nell’annuncio del 26 dicembre lo sviluppatore avverte che molti giochi possono ancora andare in crash. Avere il titolo nella libreria e riuscire a scaricarlo sono solo i primi due passaggi. Per l’esecuzione può servire una configurazione specifica per quel gioco.

L’autore propone di aggiungere la condivisione dei profili in una versione successiva. Nella prima anteprima questa funzione manca. Anche i risultati ottenuti con un gioco non si estendono automaticamente agli altri titoli della stessa libreria.

[Fonte 1](https://www.reddit.com/r/switch2hacks/comments/1ytrmbj/a_steam_client_for_nintendo_switch_2/)

## Aggiornamento del 27 dicembre 2026 — Avviso su un comando pubblicato nei commenti

Il 26 dicembre marcussacana ha segnalato che un comando suggerito da terzi nella discussione su Hollow Knight installava malware. Non eseguire comandi copiati dalle risposte di utenti sconosciuti. L’avviso riguarda un commento e non dimostra che i pacchetti ufficiali di Steamgrator siano stati alterati.

Separatamente, una proposta del 27 dicembre riguarda i DLC posseduti che Steam distribuisce in archivi separati. In una prova con CHAOS;HEAD NOAH ha risolto l’errore relativo a un file mancante. Per arrivare al menu sono servite anche modifiche a Wine. La proposta è ancora aperta.

[Fonte 1](https://github.com/marcussacana/Steamgrator-Switch/issues/1#issuecomment-8100950510) · [Fonte 2](https://github.com/marcussacana/Steamgrator-Switch/pull/7)

## Aggiornamento del 28 dicembre 2026 — Profili della community e libreria ordinabile

Steamgrator 1.1.1 è disponibile in anteprima. I nuovi profili consigliati permettono di partire dalle impostazioni condivise dalla community per il singolo gioco. Dal menu di visualizzazione si può cambiare l’ordine dei titoli.

Il progetto ha aggiunto un accesso Steam condiviso fra client e giochi tramite un plugin opzionale per kaiHEN. Il proxy per computer ha ora un download separato. Rimane importante valutare i rischi per l’account prima di usare software di terze parti.

[Fonte 1](https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.1.1) · [Fonte 2](https://github.com/marcussacana/Steamgrator-Switch/commit/eb1c73c27fc841adfe7244c44536d7935bd618ab) · [Fonte 3](https://github.com/marcussacana/Steamgrator-Switch/commit/b85c47374eb3be9ee28e283245503559ff095d7b)

## Aggiornamento del 30 dicembre 2026 — DirectX 12 e Wine

Le note della release 1.1.0 del 28 dicembre documentano anche il supporto sperimentale all'esecuzione di giochi DirectX 12 tramite vkd3d-proton. Sono previsti moduli Wine Mono facoltativi per alcuni giochi .NET, la riduzione degli stutter in determinati carichi Direct3D 11 e correzioni a blocchi, input e sincronizzazione dei salvataggi. Il supporto all'API non equivale alla compatibilità di tutti i giochi DirectX 12. Nessun benchmark indipendente verificato.

[Release 1.1.0](https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.1.0)

## Aggiornamento del 31 dicembre 2026 — Steamgrator 1.1.2: texture ridotte e nuove opzioni di compatibilità

Il codice del 31 dicembre introduce un limite opzionale alla risoluzione delle texture nei giochi Direct3D 11: può ridurre l'uso di memoria a scapito del dettaglio. Si aggiungono impostazioni per la traduzione delle istruzioni x86, un avviso quando il gioco host limita la memoria disponibile e il riconoscimento automatico della radice della microSD durante l'aggiornamento. L'installazione mostra quanti file sono stati controllati. Il commit precedente aggiorna Wine e dichiara trasferimenti da PC più rapidi, senza misure comparative pubblicate.

La 1.1.2 è nei sorgenti: l'ultima anteprima pubblica verificata resta la 1.1.1, mentre la 1.1.0 è la stabile del 28 dicembre. Non risultano prove indipendenti delle nuove opzioni o nuovi firmware compatibili.

[Fonte 1](https://github.com/marcussacana/Steamgrator-Switch/commit/c0922613ea6268d3cc7d3df68f7af1529128f1d3) · [Fonte 2](https://github.com/marcussacana/Steamgrator-Switch/commit/e8a6bbc648524bc936e4531e0868281c7c57c959)

## Aggiornamento del 31 dicembre 2026 — Steamgrator 1.2.0 pubblicata, 1.2.1 in anteprima

Il 31 dicembre alle 05:29 italiane è uscita la release stabile 1.2.0; alle 06:22 è seguita la pre-release 1.2.1. La stabile rende disponibile l'opzione per ridurre le texture DirectX 11, velocizza la preparazione dei download e la copia da PC (richiede anche il proxy aggiornato), riduce le ricerche di file mancanti e modifica l'ordinamento della libreria. Le note indicano inoltre correzioni per giochi con audio ma schermo nero e per i blocchi in caso di avvio fallito. Non sono pubblicati benchmark comparativi.

Per entrambe le versioni l'API GitHub elenca pacchetti client, proxy e aggiornamenti. La 1.2.1 non ha un changelog nell'API consultata: non attribuiamole ulteriori correzioni senza conferma. Resta necessario Wine per eseguire giochi Windows; compatibilità e prestazioni dipendono dal singolo titolo. Nessuna prova indipendente delle nuove versioni o estensione a firmware più recenti.

[Fonte 1](https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.2.0) · [Fonte 2](https://github.com/marcussacana/Steamgrator-Switch/releases/tag/1.2.1)
