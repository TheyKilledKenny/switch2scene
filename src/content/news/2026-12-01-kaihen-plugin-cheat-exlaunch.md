---
slug: "kaihen-plugin-cheat-exlaunch"
title: "kaiHEN apre ai cheat engine: plugin, mod del codice e homebrew dai giochi Switch 1"
description: "Le release del 1° dicembre ampliano le API di kaiHEN. Arrivano exlaunch-ounce e il supporto ufficiale all’apertura di hbmenu dai titoli Switch 1."
date: "2026-12-01"
category: modding
featured: true
projects: ["kaihen", "exlaunch-ounce", "civ-autoloader"]
sources: ["https://github.com/ouncebrew/kaihen/releases/tag/20261201","https://github.com/ouncebrew/kaihen/releases/tag/20261201.1","https://github.com/ouncebrew/kaihen/pull/36","https://github.com/ouncebrew/kaihen/pull/44","https://github.com/ouncebrew/exlaunch-ounce","https://github.com/SeanHeuc/civ-autoloader/releases/tag/v1.5","https://github.com/ouncebrew/kaihen/pull/47","https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.6.1-beta","https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.6.0-beta","https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.0-beta","https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.5-beta","https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.6-beta","https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.7-beta","https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.8-beta","https://github.com/ouncebrew/kaihen/pull/102","https://github.com/SeanHeuc/Civ-Autoloader/pull/38","https://github.com/SeanHeuc/Civ-Autoloader/pull/38#issuecomment-8210486319","https://github.com/SeanHeuc/Civ-Autoloader/pull/38#issuecomment-8237035323","https://github.com/SeanHeuc/Civ-Autoloader/tree/1.7.9","https://github.com/SeanHeuc/Civ-Autoloader/issues/41","https://github.com/SeanHeuc/Civ-Autoloader/issues/41#issuecomment-8255778347","https://github.com/SeanHeuc/Civ-Autoloader/issues/41#issuecomment-8255859130","https://github.com/SeanHeuc/Civ-Autoloader/issues/41#issuecomment-8256276314"]
cover: "images/covers/news/kaihen-plugin-cheat-exlaunch.svg"
coverAlt: "kaiHEN — Plugin e avvio homebrew"
---

La scena modding di Switch 2 sta sbloccando un nuovo livello. Dopo LayeredFS, ouncebrew ha pubblicato due aggiornamenti di kaiHEN che mettono a disposizione degli sviluppatori strumenti decisamente più potenti.

## 🎮 Verso i cheat engine

Le nuove API permettono ai plugin di leggere e modificare memoria e codice dei giochi in esecuzione. La funzione di collegamento automatico ai giochi nativi Switch 2 è disattivata per impostazione predefinita. Con 20261201.1 arriva inoltre l'accesso al processo del filesystem da parte dei plugin: gli sviluppatori possono realizzare estensioni senza dover integrare ogni modifica nella distribuzione principale di kaiHEN.

Non è ancora un cheat manager pronto all'uso: è l'infrastruttura che può rendere possibili debugger, strumenti di ricerca e mod più evolute. L'uso di modifiche nei giochi online può comportare sanzioni e compromettere l'esperienza degli altri giocatori.

## 🧩 LayeredFS e homebrew menu

La versione 20261201 introduce la sostituzione integrale di RomFS, il supporto alle immagini suddivise per FAT32 e il caricamento di moduli di codice aggiuntivi. È possibile cambiare alcune caratteristiche non firmate dei metadati del processo, mantenendo inalterati i permessi firmati del titolo. Le mappature JIT disponibili salgono a 4096.

Arriva anche un file di configurazione in stile Atmosphère: si può disattivare LayeredFS e scegliere il pulsante che apre hbmenu. La PR #36 è stata integrata: tenendo premuto il pulsante previsto si può aprire l'homebrew menu anche da titoli Switch 1 compatibili a 64 bit, dopo aver già attivato kaiHEN.

## ⚡ exlaunch-ounce: le mod diventano codice

Il 1° dicembre è nato exlaunch-ounce, un adattamento del framework exlaunch per sviluppare mod C/C++ nei giochi Switch 2. Il progetto sfrutta le nuove capacità di kaiHEN per applicare patch e hook al codice. È un progetto per sviluppatori, ancora in lavorazione, senza una release pubblica taggata al momento della verifica.

## 🔓 Civ-Autoloader 1.5

Anche Civ-Autoloader passa alla versione 1.5, separando la distribuzione di kaiHEN dal pacchetto autoloader. Lo sviluppatore raccomanda il proprio fork 20261201.2, che aggiunge correzioni all'apertura di hbmenu da Switch 1/Switch 2 Edition e log su SD. Non va confuso con le release ufficiali ouncebrew: la correzione upstream corrispondente (PR #47) è ancora aperta.

Nessuna di queste novità costituisce un nuovo exploit kernel o un bypass confermato per il firmware 23.5.0. kaiHEN rimane sperimentale, con accesso alla memoria interna e rischi concreti per la console. L'autore raccomanda un riavvio prima di cambiare build.

## Aggiornamento dell'8 dicembre — Civ-Autoloader 1.6.0 e 1.6.1 beta

La beta introduce un gestore grafico dei salvataggi su Switch 2: selezione utente, conferma prima della sovrascrittura e copia dell'originale su SD. La 1.6.1, pubblicata l'8 dicembre, ripristina una versione precedente di CivSwitchFS dopo segnalazioni di bassa percentuale di successo della 1.6.0. Richiede kaiHEN almeno 20261127.1, distribuito separatamente; il fork raccomandato non coincide con upstream. Firmware di riferimento 23.0.1. Nessuna garanzia contro brick e nessun test indipendente.

## Aggiornamento del 19 dicembre 2026 — Civ-Autoloader 1.7.0 beta accorcia l’attesa

Da circa **35 a 14 secondi** sulla console di prova di SeanHeuc. Il dato riguarda la seconda fase di un avvio riuscito attraverso Civilization VII. Il tempo totale e la percentuale di tentativi riusciti sono due misure diverse, per cui quei 14 secondi da soli non dicono quanto si aspetterà a ogni partita.

La [beta del 19 dicembre](https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.0-beta) corregge anche alcuni blocchi durante l’avvio e un problema nella pulizia del salvataggio. Il riferimento rimane il firmware **23.0.1**. kaiHEN è distribuito separatamente. Restano i rischi per i salvataggi e la memoria interna. Nessun test indipendente conferma i tempi o estende la compatibilità ai firmware più recenti.

## Aggiornamento del 29 dicembre 2026 — Civ-Autoloader 1.7.5 beta è disponibile

La release del 28 dicembre aggiorna i controlli sui file necessari prima dell’avvio. Il progetto indica kaiHEN 20261127.1 come requisito minimo e conferma il supporto al ramo ufficiale.

Il pacchetto non comprende kaiHEN. La versione è ancora beta e le modifiche non dimostrano il supporto a nuovi firmware della console.

[Fonte 1](https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.5-beta)

## Aggiornamento del 29 dicembre 2026 — Civ-Autoloader 1.7.6 beta

La seconda beta in due giorni ritocca le temporizzazioni di CivSwitchFS e mantiene i controlli di avvio introdotti nella 1.7.5. Le note non quantificano il miglioramento della percentuale di successo.

Il riferimento resta il firmware 23.0.1. Il requisito minimo dichiarato è kaiHEN 20261127.1. La beta non estende la compatibilità ad altri firmware.

[Fonte 1](https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.6-beta)

## Aggiornamento del 29 dicembre 2026 — Civ-Autoloader 1.7.7 beta riduce il lavoro all'avvio

La 1.7.7 beta del 29 dicembre (16:43 UTC) ottimizza la fase di avvio, riducendo le operazioni ripetute e usando una cache per alcuni dati necessari alla procedura. I log includono ora i millisecondi, utili per misurare i tempi dei tentativi. Non vengono indicati nuovi tempi complessivi né una percentuale di successo. Sono disponibili pacchetti ESP32 e NRO per entrambe le generazioni di console. Il requisito minimo dichiarato rimane kaiHEN 20261127.1, separato dal pacchetto, e il fork dell'autore è raccomandato. La compatibilità con kaiHEN 1.0.0, pubblicato successivamente, non è confermata da queste note. Il riferimento rimane 23.0.1: non è un nuovo bypass, né una garanzia contro danni alla memoria interna.

[Fonte 1](https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.7-beta)

## Aggiornamento del 30 dicembre 2026 — Civ-Autoloader 1.7.8 beta: più chiarezza se l'avvio fallisce

La beta 1.7.8 del 30 dicembre (04:03 italiane) rende più chiara la diagnostica quando l'avvio non riesce. Il timeout predefinito scende a 20 secondi e, se il bootstrap è ancora in esecuzione o non termina correttamente, vengono preservate cache e risorse anziché rimuoverle. La release contiene pacchetti ESP32 e NRO per Switch 1 e Switch 2. kaiHEN non è incluso: il requisito minimo dichiarato resta 20261127.1, ma ora lo sviluppatore raccomanda il ramo ufficiale.

L'autore segnala inoltre un problema nella struttura dell'archivio ufficiale kaiHEN 1.0.0. La PR #102 propone di uniformare la posizione del bootstrap nel pacchetto, ma è ancora aperta: non è una correzione già distribuita. Le verifiche dichiarate riguardano la sintassi e le modifiche, non la compilazione completa. L'autore anticipa anche S2-Autoloader per più giochi, senza una release verificata. Il firmware di riferimento rimane 23.0.1; non è dimostrato alcun nuovo bypass né un aumento della percentuale di successo.

[Release 1.7.8 beta](https://github.com/SeanHeuc/Civ-Autoloader/releases/tag/v1.7.8-beta) · [PR #102](https://github.com/ouncebrew/kaihen/pull/102)

## Aggiornamento del 30 dicembre 2026 — ESP32-C3 è una proposta

La PR #38 del 28 dicembre, aggiornata il 30, propone di aggiungere ESP32-C3 con 4 MB di memoria flash come alternativa a ESP32-S3 per il loader LDN. Interessa la compilazione e il pacchettizzamento del firmware della scheda, non la compatibilità del firmware Nintendo. La proposta è ancora aperta: la 1.7.8 beta non conferma il supporto alla nuova scheda, né risultano prove hardware per questa modifica. Il riferimento per la console resta 23.0.1.

[Fonte originale](https://github.com/SeanHeuc/Civ-Autoloader/pull/38)

## Aggiornamento del 31 dicembre 2026 — ESP32-C3, primi riscontri sul ramo 1.7.9

La PR 38 è ancora aperta, ma SeanHeuc ha dichiarato di averne integrato il contributo nel ramo di sviluppo 1.7.9 e di aver compilato e verificato separatamente i pacchetti per C3 e S3. Un altro contributore, il 30 dicembre, riferisce di aver avviato un ESP32-C3 Super Mini con 4 MB di flash e senza PSRAM, dopo modifiche alla configurazione della scheda e della radio Wi-Fi. Ha verificato l'avvio del dispositivo e il passaggio alla modalità LDN; il trasferimento completo con una Switch 2 non è ancora stato provato. La beta pubblica resta 1.7.8: nessuna nuova compatibilità del firmware Nintendo è dimostrata. Il riferimento rimane 23.0.1.

[Fonte 1](https://github.com/SeanHeuc/Civ-Autoloader/pull/38#issuecomment-8210486319) · [Fonte 2](https://github.com/SeanHeuc/Civ-Autoloader/pull/38#issuecomment-8237035323) · [Fonte 3](https://github.com/SeanHeuc/Civ-Autoloader/tree/1.7.9)

## Aggiornamento del 31 dicembre 2026 — Segnalazioni di avvio bloccato nelle beta 1.7.x

Nella issue #41 aperta il 29 dicembre, più utenti segnalano un blocco al 42% della fase di avvio con le beta 1.7.x. Due descrivono Switch 2 su firmware 23.0.1, Civilization VII su cartuccia e microSD Express ufficiale da 256 GB; anche la 1.7.8 fallisce nei loro tentativi. Il primo riferisce che la 1.6.1 funzionava; altri utenti hanno invece ottenuto un avvio dopo diversi tentativi, anche con una scheda diversa. Le segnalazioni aggiornate al 31 dicembre non provano che la scheda sia la causa o che tornare a una beta precedente sia più sicuro. La issue è aperta, nessuna correzione verificata né nuova compatibilità firmware.

[Segnalazioni degli utenti](https://github.com/SeanHeuc/Civ-Autoloader/issues/41)

## Aggiornamento del 31 dicembre 2026 — Anche la beta precedente può fallire

Nel pomeriggio del 31 dicembre due ulteriori utenti riferiscono che anche la 1.6.1-beta non si avvia sulle loro console. Uno dichiara di avere la revisione con batteria rimovibile, firmware 23.0.1 e microSD non Express FAT32: anche dopo dieci tentativi la verifica di accesso allo storage fallisce. L'altro riferisce successivamente un avvio riuscito con un nuovo profilo utente, senza ulteriori dettagli. Sono testimonianze, non una diagnosi: non è dimostrato che la revisione hardware o il profilo utente siano la causa, né che cambiare profilo risolva generalmente il problema. La issue rimane aperta.

[Segnalazione 1](https://github.com/SeanHeuc/Civ-Autoloader/issues/41#issuecomment-8255778347) · [Segnalazione 2](https://github.com/SeanHeuc/Civ-Autoloader/issues/41#issuecomment-8255859130) · [Segnalazione 3](https://github.com/SeanHeuc/Civ-Autoloader/issues/41#issuecomment-8256276314)
