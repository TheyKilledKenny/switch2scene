---
slug: "hen-switcher"
title: "HEN Switcher separa i profili di kaiHEN, okaihen e nx2-flow"
description: "Il prototipo conserva una copia della configurazione precedente e controlla i file prima del cambio."
date: "2026-12-19"
category: modding
projects: ["hen-switcher"]
sources: ["https://github.com/Garnet0115/hen-switcher","https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.2","https://github.com/Garnet0115/hen-switcher/commit/043e85fed3e2734740c2e8581de49a8c274d3af7","https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.5","https://github.com/Garnet0115/hen-switcher/commit/964bdd0c3f958494eb18ae39292fd7369a1e6612","https://github.com/Garnet0115/hen-switcher/commit/bc8d9b27222ca48dfd639650d915d306a336b0c4","https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.7","https://github.com/Garnet0115/hen-switcher/commit/628c673a3090404ccb503413e436dd5315a99a37","https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.8","https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.9","https://github.com/Garnet0115/hen-switcher/blob/v0.1.9/CHANGELOG.md"]
cover: "images/covers/news/hen-switcher.svg"
coverAlt: "HEN Switcher — Profili e plugin su Switch 2"
---

Provare una configurazione diversa e poi tornare a quella che funzionava è il problema che **HEN Switcher** cerca di risolvere. La versione 0.1.2 è uscita il 18 dicembre. Il progetto di Muse feat.Garnet distingue i profili di kaiHEN, okaihen e della variante destinata a nx2-flow.

## Che cosa cambia davvero

Il programma conserva una copia della configurazione in uso, controlla i file del profilo scelto e tiene da parte la versione precedente. Le modifiche riguardano il prossimo avvio. Il software che gira in memoria continua a usare il profilo attuale.

L’autore indica come riferimento il firmware 23.0.1 con autoloader Civ VII e definisce la serie 0.1 un prototipo. Il controllo dei file da solo non garantisce che una combinazione di plugin funzioni. È prudente tenere una copia di sicurezza separata.

## Aggiornamento del 25 dicembre 2026 — Un indicatore durante la scansione

Il codice della 0.1.3 mostra una schermata di attesa mentre l’app aggiorna l’elenco. Si distingue così una scansione in corso da un’interfaccia bloccata. Non abbiamo verificato la disponibilità del pacchetto compilato.

[Fonte 1](https://github.com/Garnet0115/hen-switcher/commit/043e85fed3e2734740c2e8581de49a8c274d3af7)

## Aggiornamento del 30 dicembre 2026 — Un profilo separato per kaiHEN 1.0.0

La 0.1.5 riconosce il nuovo nome del pacchetto ufficiale di kaiHEN 1.0.0 e lo salva in un profilo separato da quello della 20261201.1, senza sostituire la configurazione in uso. Il cambio richiede un riavvio; l'autore avverte che l'avvio tramite Civ VII con 1.0.0 non è garantito. Riferimento: firmware 23.0.1. La release del 30 dicembre include un NRO, ma il prototipo non è completamente verificato su hardware.

[Release originale](https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.5) · [Modifiche ai sorgenti](https://github.com/Garnet0115/hen-switcher/commit/964bdd0c3f958494eb18ae39292fd7369a1e6612)

## Aggiornamento del 31 dicembre 2026 — Liste scorrevoli e profili colorati

I sorgenti della 0.1.6, aggiornati il 31 dicembre alle 06:20 CET, correggono la navigazione quando i profili non entrano tutti sullo schermo: liste scorrevoli anche per plugin e backup, indicatore della posizione e gruppi colorati per famiglia HEN. Il profilo corrispondente alla configurazione in uso viene preselezionato. I colori sono solo un aiuto visivo, non una verifica di compatibilità; le regole di sicurezza del cambio profilo restano invariate. Il progetto rimane un prototipo per firmware 23.0.1 con autoloader Civ VII; non è stata verificata la disponibilità del pacchetto compilato.

[Modifiche ai sorgenti](https://github.com/Garnet0115/hen-switcher/commit/bc8d9b27222ca48dfd639650d915d306a336b0c4)

## Aggiornamento del 1° gennaio 2027 — Ricarica di kaiHEN senza riavvio e gestione delle copie

La release 0.1.7, pubblicata alle 01:19 italiane del 1° gennaio, include un NRO. Su kaiHEN 1.0.0 e fork compatibili il programma può ricaricare l'ambiente e riavviare i plugin senza riavviare la console. Le versioni prive di hot reload, come 20261201.1, restano escluse. È inoltre possibile eliminare copie salvate e scegliere un limite di conservazione di 3, 5 o 10 copie, oppure lasciarlo illimitato (impostazione predefinita). L'ambiente corrente e il backup precedente più recente sono protetti dall'eliminazione secondo il changelog. Il firmware di riferimento del progetto rimane 23.0.1; il nuovo NRO non è stato testato indipendentemente.

[Fonte 1](https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.7) · [Fonte 2](https://github.com/Garnet0115/hen-switcher/commit/628c673a3090404ccb503413e436dd5315a99a37)

## Aggiornamento del 1° gennaio 2027 — File manager e backup per famiglia HEN

La 0.1.8, pubblicata alle 11:03 CET, aggiunge un gestore dei file della microSD con controllo dello spazio, conferma delle sovrascritture e protezioni predefinite per le cartelle essenziali. Il limite di conservazione dei backup si applica ora separatamente a ogni famiglia HEN, anziché a tutte le copie insieme. La 0.1.9, pubblicata alle 12:02 CET, rende leggibili anche i nomi lunghi grazie allo scorrimento orizzontale della voce selezionata. Le regole di sicurezza del cambio profilo non sono cambiate.

Entrambe le release elencano un NRO. Il firmware di riferimento rimane 23.0.1, senza nuove conferme indipendenti di compatibilità; prima di gestire o eliminare copie, salvate i dati importanti separatamente.

[Release 0.1.8](https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.8) · [Release 0.1.9](https://github.com/Garnet0115/hen-switcher/releases/tag/v0.1.9) · [Changelog](https://github.com/Garnet0115/hen-switcher/blob/v0.1.9/CHANGELOG.md).
