---
slug: "sw2-home-tiles"
title: "Gli homebrew di Switch 2 si avviano dalla HOME con sw2-home-tiles"
description: "Con sw2-home-tiles 0.1.0 ogni applicazione compatibile può avere un nome e una propria icona sulla HOME. Per riaprirla non serve più passare ogni volta dal menu homebrew."
date: "2026-12-29"
category: homebrew
projects: ["sw2-home-tiles"]
sources: ["https://github.com/ItsNerisma/sw2-home-tiles","https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.1.0","https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.3.0","https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.4.0","https://github.com/ItsNerisma/sw2-home-tiles/commit/63e4035e42af9b906bd4f052e047b1ec9223d1b1","https://github.com/ItsNerisma/sw2-home-tiles/commit/380102941b618dc95755bf10bee8ae8b9fe6d6c9","https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.5.1","https://github.com/ItsNerisma/sw2-home-tiles/commit/ad4ad566f68f2e6d477d833f9805b4ec90410bbf","https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.5.2"]
cover: "images/covers/news/sw2-home-tiles.svg"
coverAlt: "sw2-home-tiles — Una tessera per ogni app"
---

Con sw2-home-tiles 0.1.0 ogni applicazione compatibile può avere un nome e una propria icona sulla HOME. Per riaprirla non serve più passare ogni volta dal menu homebrew.

## Una tessera per ogni app

Il plugin controlla la cartella switch sulla microSD e le sue sottocartelle immediate. Riconosce applicazioni NRO e NSO e permette di escludere quelle che non si vogliono vedere nella schermata principale.

## Requisiti e limiti

La versione del 28 dicembre richiede una build recente di kaiHEN e un’applicazione installata compatibile. Lo sviluppatore specifica che kaiHEN 20261201.1 è troppo vecchio.

Il rilevamento di un programma durante la scansione non garantisce che la sua icona sia stata creata. Non sono disponibili prove indipendenti su tutte le applicazioni.

[Documentazione](https://github.com/ItsNerisma/sw2-home-tiles) · [Versione 0.1.0](https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.1.0)

## Aggiornamento del 29 dicembre 2026 — Precisazione sui requisiti e sul database HOME

Le note originali della 0.1.0 indicano espressamente il firmware 23.0.1 e una build kaiHEN con protocollo 14 e arresto cooperativo dei plugin. La modifica agisce sul filesystem in memoria e scrive nel database dei titoli: l'autore raccomanda il backup della configurazione e sconsiglia l'uso simultaneo del vecchio mounter CivSwitchNativeLoader. Dopo uno spegnimento normale le tessere scompaiono, ma il contenuto installato resta sulla console. I test su PC simulano i servizi della console e non dimostrano il comportamento della HOME su hardware reale.

## Aggiornamento del 29 dicembre 2026 — La 0.3.0 corregge l'avvio dei giochi

La release 0.3.0 del 29 dicembre (19:45 UTC) corregge un problema che impediva l'avvio di alcune cartucce con aggiornamenti e di alcuni titoli installati mentre Home Tiles era attivo. Gli NRO ricevono ora un ambiente, una gestione della memoria e un'interfaccia simili a quelli di hbloader. Il plugin elimina soltanto il salvataggio vuoto che ha creato, preservando quelli utilizzati da giochi e homebrew. Sono disponibili il plugin NSO e il gestore NRO opzionale. L'autore indica firmware 23.0.1 e una build recente di kaiHEN main; non dichiara esplicitamente un test con la nuova 1.0.0. Le correzioni non sono state verificate indipendentemente. Restano valide le precauzioni relative al database dei titoli.

[Release 0.3.0]( https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.3.0)

## Aggiornamento del 30 dicembre 2026 — La 0.4.0 permette di ordinare le tessere della HOME

La release del 30 dicembre alle 09:46 UTC introduce un ordine personalizzato opzionale tramite l'app complementare. Si può mantenere in testa l'ultima app o gioco utilizzato oppure scegliere una disposizione fissa; disattivando la funzione si torna all'ordine nativo senza perdere la configurazione. Il plugin applica la disposizione mentre un'app è in esecuzione e riutilizza le informazioni della HOME se nulla è cambiato. L'autore indica firmware 23.0.1 e una build recente di kaiHEN main. Restano le precauzioni per il database titoli e l'assenza di prove indipendenti.

[Release 0.4.0](https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.4.0) · [Fonte 2](https://github.com/ItsNerisma/sw2-home-tiles/commit/63e4035e42af9b906bd4f052e047b1ec9223d1b1)

## Integrazione del 31 dicembre 2026 — Aggiornamenti dal gestore e altre funzioni della 0.4.0

Le note ufficiali della 0.4.0, pubblicata il 30 dicembre alle 12:15 UTC (precisazione rispetto all'orario riportato sopra), confermano anche l'eliminazione di un'app senza cancellare gli altri file della sua cartella, l'avvio senza scelta utente e l'aggiornamento delle release successive dal gestore. La 0.4.0 va installata manualmente; il gestore può scaricare e verificare una versione successiva e conserva una copia del plugin precedente. Gli asset elencati sono NSO e NRO. Restano i requisiti firmware 23.0.1 e kaiHEN main recente; nessun test indipendente.

[Note della release](https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.4.0) · [Precisazione nella documentazione](https://github.com/ItsNerisma/sw2-home-tiles/commit/380102941b618dc95755bf10bee8ae8b9fe6d6c9)

## Aggiornamento del 1° gennaio 2027 — Home Tiles 0.5.1 e compatibilità kaiHEN

La release 0.5.1, pubblicata alle 18:49 italiane, introduce un gestore ridisegnato, l'ordinamento comune di giochi e homebrew, il ripristino dell'ordine per ultima esecuzione e il riconoscimento automatico del gioco nativo necessario per creare le tessere. L'ordine della HOME viene conservato al riavvio. La release elenca il plugin NSO e il gestore NRO. Le note indicano firmware 23.0.1 e una build recente di kaiHEN main. Un commit successivo, delle 19:04, sostituisce la libreria del fork okaihen con quella di kaiHEN 1.0.0 ufficiale: il nuovo codice usa il protocollo di avvio plugin 2, mentre main dal 30 dicembre usa il 3. L'autore avverte che queste build main rifiutano i plugin compilati per la 1.0.0. Non attribuiamo questa modifica al binario pubblicato prima del commit; non risultano test indipendenti. Restano i rischi per il database titoli.

[Release 0.5.1](https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.5.1) · [Modifica successiva](https://github.com/ItsNerisma/sw2-home-tiles/commit/ad4ad566f68f2e6d477d833f9805b4ec90410bbf)

## Aggiornamento del 2 gennaio 2027 — Home Tiles 0.5.2 corregge il crash iniziale

La release 0.5.2 del 1° gennaio alle 21:33 italiane corregge il crash all'avvio su kaiHEN 1.0.0 usando lo stack di lavoro della libreria. Accetta anche le cartucce Switch 2 Edition come donor, quando contengono il programma Switch 2; una semplice cartuccia Switch 1 non è sufficiente. Mantiene cache, configurazioni e tessere già presenti. GitHub elenca NSO e NRO. I requisiti dichiarati sono firmware 23.0.1 e kaiHEN 1.0.0. Nessun test indipendente del pacchetto.

[Fonte originale 1](https://github.com/ItsNerisma/sw2-home-tiles/releases/tag/v0.5.2)
