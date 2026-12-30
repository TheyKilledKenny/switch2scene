---
slug: "seedsow-semi-untethered"
title: "Seedsow: kaiHEN senza PC dopo la configurazione"
description: "Un percorso sperimentale semi-untethered su firmware 23.0.1."
date: "2026-12-11"
category: jailbreak
featured: false
projects: ["seedsow-semi-untethered"]
sources: ["https://gitlab.com/rushinz/seedsow-semi-untethered","https://github.com/Malev0/seedsow-fs-kaihen","https://gbatemp.net/threads/seedsow-fs-kaihen-installer-nro-for-nintendo-switch-2.686936/","https://gitlab.com/rushinz/seedsow-semi-untethered/-/releases/v1.0.2","https://gbatemp.net/threads/seedsow-fs-kaihen-installer-nro-for-nintendo-switch-2.686936/page-3","https://github.com/SeanHeuc/kaihen/releases/tag/20261219.1","https://github.com/Malev0/seedsow-fs-kaihen/commit/7308b9dd069ed55238b5a9214db9f145f33e9ab1"]
cover: "images/covers/news/seedsow-semi-untethered.svg"
coverAlt: "Seedsow semi-untethered — Avvio semi-untethered"
---

Il progetto di rushinz propone una componente Lua autonoma per avviare kaiHEN tramite Seedsow Lullaby dopo una configurazione iniziale. La documentazione di Malev0 descrive un percorso analogo senza PC o rete durante l'avvio.

## Compatibilità e limiti

Il riferimento è il firmware 23.0.1. Non è un coldboot né un CFW persistente. I test sono dichiarati dagli autori; l'accesso FS comporta rischi di blocco e brick. Nessuna compatibilità 23.6.0 dimostrata. L'ultima release GitLab non è stata verificata direttamente.

## Aggiornamento dell'11 dicembre: avviso sulla sicurezza

Il README originale ora avverte che, in caso di un arresto in stato non sicuro durante i tentativi dell'exploit, non bisogna chiudere normalmente il gioco. L'autore raccomanda di tenere premuto **Power per 15 secondi** per forzare lo spegnimento. È una precauzione dichiarata dal progetto, **non una garanzia contro danni o corruzione dei salvataggi**. Il backup preventivo resta indispensabile. Le versioni del progetto e del relativo installer seguono due cronologie separate.

[Repository e sorgenti](https://gitlab.com/rushinz/seedsow-semi-untethered).

## Aggiornamento del 18 dicembre 2026

L'installer Seedsow FS-Kaihen 0.10.0 del 14 dicembre permette di scegliere il fork, separa le cache e genera launcher TUI o GUI. L'autore dichiara un test GUI dopo riavvio con SeanHeuc/kaihen 20261208.1; il launcher TUI non è stato testato in avvio con quel fork. Nessuna estensione firmware dimostrata.

[Fonte originale](https://gbatemp.net/threads/seedsow-fs-kaihen-installer-nro-for-nintendo-switch-2.686936/).

## Aggiornamento del 19 dicembre 2026

La cronologia pubblica di rushinz conferma la versione **1.0.2 del 5 dicembre**. Il numero 0.10.0 citato sopra riguarda invece l’installer di Malev0. I due progetti hanno versioni indipendenti. Il riferimento rimane il firmware 23.0.1 e restano validi gli avvisi sulla possibile perdita dei salvataggi. Nessuna estensione del supporto al 23.6.0 è documentata da questa release.

## Aggiornamento del 20 dicembre 2026 — Una segnalazione sul fork di SeanHeuc

Sul forum GBAtemp un utente segnala che l’installer **Seedsow FS-Kaihen** può indicare come incompleto il pacchetto 20261219.1 del fork di SeanHeuc. La discussione collega il messaggio alla nuova disposizione dei file. Il caso riguarda quella specifica combinazione di installer e pacchetto. Non abbiamo una verifica indipendente della correzione.

[Discussione su GBAtemp](https://gbatemp.net/threads/seedsow-fs-kaihen-installer-nro-for-nintendo-switch-2.686936/page-3) · [Fonte complementare](https://github.com/SeanHeuc/kaihen/releases/tag/20261219.1)

## Aggiornamento del 30 dicembre 2026 — installer Malev0

Il commit di Malev0 del 29 dicembre alle 23:54 UTC riorganizza l'installer attorno alla configurazione iniziale e semplifica l'interfaccia, rimuovendo vari strumenti di ricerca e diagnostica. Il README successivo indica l'adattamento a kaiHEN 1.0.0. Si tratta dell'installer di Malev0, non di una nuova versione del progetto Lua di rushinz né di un nuovo exploit. Non abbiamo verificato una nuova release binaria o test indipendenti; resta il riferimento al firmware 23.0.1.

[Commit originale](https://github.com/Malev0/seedsow-fs-kaihen/commit/7308b9dd069ed55238b5a9214db9f145f33e9ab1)
