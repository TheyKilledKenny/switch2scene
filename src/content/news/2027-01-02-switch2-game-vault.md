---
slug: "switch2-game-vault"
title: "Game Vault: un ramo sperimentale estende i backup dei giochi propri"
description: "Un fork personale studia backup più completi di giochi, aggiornamenti e contenuti aggiuntivi; il ripristino su console è ancora da verificare."
date: "2027-01-02"
category: homebrew
projects: ["switch2-game-vault"]
sources: ["https://github.com/flex36ty/switch2-gamevault","https://github.com/flex36ty/switch2-gamevault/releases/tag/v0.4.5","https://github.com/xbcyl813/switch2-gamevault","https://github.com/xbcyl813/switch2-gamevault/commit/a523f8eb741da07ababf4d978492741a74b6ce4e"]
cover: "images/covers/news/switch2-game-vault.svg"
coverAlt: "Game Vault — Backup e ripristino: nuovo ramo sperimentale"
---

**Game Vault** è un'applicazione non ufficiale per Nintendo Switch 2 che permette di conservare copie dei propri giochi e salvataggi, su microSD o su un proprio spazio di archiviazione in rete. Il 1° gennaio è comparso un aggiornamento in un ramo personale del progetto che cerca di conservare insieme gioco, aggiornamenti e contenuti aggiuntivi (DLC).

Non è una nuova versione ufficiale: il progetto originale di flex36ty ha pubblicato la 0.4.5 il 19 novembre 2026; il ramo di xbcyl813 è una variante sperimentale, con sorgenti pubblici ma senza una release verificata. L'autore della variante riferisce compilazione e prove su PC, ma il ripristino sulla console resta da collaudare.

## Cosa serve e quali sono i limiti

Game Vault richiede una Switch 2 già predisposta per le applicazioni non ufficiali. L'originale documenta un ambiente specifico di kaiHEN e il metodo CivSwitch basato su Civilization VII. Il firmware numerico non è indicato nelle fonti consultate e non è dimostrata compatibilità con kaiHEN 1.0.0. Non è un nuovo jailbreak. I backup non trasferiscono le licenze Nintendo né garantiscono la possibilità di avviare i giochi dopo un ripristino della console. Usare soltanto contenuti propri; prima di affidarsi allo strumento conservare copie separate dei dati importanti.

## Approfondimento tecnico

La release 0.4.5 corregge la validazione dei metadati degli aggiornamenti, in particolare per Mario Kart World. Le note originali riportano compilazione e test di regressione riusciti, oltre all'avvio del backup confermato da un utente; completamento e ripristino di quel backup non risultano confermati. GitHub elenca un NRO, archivi sorgenti e runtime e checksum.

Il commit del ramo personale del 1° gennaio alle 03:00 italiane introduce uno schema di catalogo aggiuntivo, denominato schema 3, per conservare i metadati NCM e gli archivi cifrati dei componenti di un titolo. I percorsi di backup della 0.4.5 restano presenti. Lo schema non importa ticket, non ricostruisce licenze e non modifica le firme: il ripristino dipende dalle autorizzazioni già presenti sulla console. L'autore segnala verifiche di compilazione e regressione su host, non una prova completa di ripristino su Switch 2. Nessun test indipendente è stato effettuato.

[Progetto originale](https://github.com/flex36ty/switch2-gamevault) · [Release 0.4.5](https://github.com/flex36ty/switch2-gamevault/releases/tag/v0.4.5) · [Ramo sperimentale](https://github.com/xbcyl813/switch2-gamevault) · [Modifica del 1° gennaio](https://github.com/xbcyl813/switch2-gamevault/commit/a523f8eb741da07ababf4d978492741a74b6ce4e)
