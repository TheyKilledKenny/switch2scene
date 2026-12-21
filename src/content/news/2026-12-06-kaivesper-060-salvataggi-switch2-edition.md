---
slug: "kaivesper-060-salvataggi-switch2-edition"
title: "KaiVesper 0.6.0 beta: salvataggi diretti su SD e Switch 2 Edition"
description: "La nuova beta integra lo stand-in e separa le edizioni potenziate; KaiVesper-Prep debutta in un pacchetto Windows."
date: "2026-12-06"
category: loaders
featured: true
projects: ["kaivesper","kaivesper-prep"]
sources: ["https://github.com/Sank-kab/KaiVesper/releases/tag/v0.6.0-beta","https://github.com/Sank-kab/KaiVesper-Prep/releases/tag/v0.6.0-beta","https://github.com/Sank-kab/KaiVesper/commit/956f1720e10585ed3495c16ce26281f4cc229f79","https://github.com/Sank-kab/KaiVesper-Prep/releases/tag/v0.7.1-beta","https://github.com/Sank-kab/Kai-MTP","https://github.com/Sank-kab/KaiVesper/commit/3690c25a179ff7f81a8e661f57fec5857b678d4c","https://github.com/Sank-kab/KaiVesper-Prep/commit/58a7a776ca85ed8d37c1b9c3f5446ddc7e57179c","https://github.com/Sank-kab/KaiVesper/commit/cfee13db634c91f5baf5f38c4aa8a33db3a00047","https://github.com/Sank-kab/KaiVesper/tree/v0.7.2-beta"]
cover: "images/covers/news/kaivesper-060-salvataggi-switch2-edition.svg"
coverAlt: "KaiVesper 0.6.0 — Salvataggi su SD e Switch 2 Edition"
---

Il 6 dicembre Sank-kab ha pubblicato KaiVesper 0.6.0-beta insieme alla prima release impacchettata di KaiVesper-Prep. L'obiettivo è ridurre la dipendenza dai salvataggi del titolo ospitante e gestire meglio le edizioni potenziate.

## Salvataggi senza scambio sulla NAND

Un piccolo modulo stand-in integrato intercetta le richieste dei profili a 64 bit e indirizza i salvataggi dell'account, del dispositivo, temporanei e della cache verso la microSD. L'autore descrive anche la migrazione automatica dei vecchi salvataggi e il ripristino dell'eventuale salvataggio stock precedentemente scambiato. Non è una garanzia che ogni titolo o salvataggio sia compatibile: prima di migrare, conservate un backup indipendente.

## Switch 2 Edition e pacchetti aggiuntivi

La beta introduce un terzo slot host dedicato alle Switch 2 Edition, oltre a quelli Switch 1 e Switch 2. La libreria distingue le tre categorie e supporta la gestione virtuale dei pacchetti aggiuntivi AOC, compresi gli upgrade pack. Il companion Windows amplia la preparazione dei metadati e le correzioni per servizi di sistema e trasferimenti OunceMTP.

## Requisiti

Il riferimento è kaiHEN 20261201.1; alcune funzioni avanzate richiedono le modifiche previste dal progetto. Il pacchetto Windows necessita di Node.js e, per determinate operazioni, Python; Docker e WSL2 riguardano funzioni specifiche. Si tratta di prerelease: non dimostra un nuovo jailbreak o la compatibilità con il firmware 23.5.0.

## Aggiornamento del 7 dicembre: KaiVesper 0.6.1-beta

Il nuovo commit aggiorna lo stand-in con rilevamento dinamico dei servizi, capacità di 128 punti di intercettazione e 64 servizi, e un fallback Mii valido. La modalità ON + Log aggiunge diagnostica su microSD per individuare problemi di compatibilità; resta disponibile la modalità ON senza logging. Sono modifiche ai sorgenti: non è confermata la disponibilità del nuovo NRO né la compatibilità con tutti i giochi. Il riferimento rimane kaiHEN 20261201.1+ e il firmware 23.0.1; nessuna estensione dimostrata. Conservate backup dei salvataggi.

## Aggiornamento del 9 dicembre: KaiVesper-Prep 0.7.1-beta

Il companion Windows ripristina i trasferimenti USB MTP diretti in tutte e tre le modalità principali. Riconosce Kai-MTP v3.0 Turbo e mantiene il fallback per OunceMTP. I dati RomFS già preparati vengono trasferiti senza duplicarli in cartelle temporanee; l'indicatore di avanzamento mostra byte, velocità e tempo residuo e raggiunge il 100% soltanto a operazione conclusa.

Il builder integra il commit kaiHEN 75b2ab1c con le PR #63, #65 e #70, dedicate alla gestione dinamica dei plugin e al reload. È una build specifica del progetto, non una nuova release ufficiale di kaiHEN. L'autore dichiara velocità USB fino a circa 200 MiB/s con Kai-MTP e USB 3.0; non abbiamo verificato indipendentemente queste prestazioni. Il firmware esatto non è specificato nella release e la compatibilità con 23.5.0 non è dimostrata.

La prerelease è disponibile come [ZIP Windows](https://github.com/Sank-kab/KaiVesper-Prep/releases/tag/v0.7.1-beta). Conservate backup dei vostri dati prima di aggiornare.

## Aggiornamento del 20 dicembre 2026 — Interfaccia a 720p e ripristino dei salvataggi

I sorgenti di **KaiVesper 0.7.1 beta** introducono una nuova interfaccia a 720p e la possibilità di ripristinare lo stato precedente dei salvataggi in caso di errore. Su Windows **KaiVesper-Prep 0.7.2 beta** corregge problemi nei trasferimenti MTP e nella gestione dei contenuti aggiuntivi.

Il progetto indica firmware 23.0.1 e hbmenu. FAT32 rimane sperimentale e l’autore non ha provato una scheda fisica in questo formato. Conviene conservare una copia separata dei progressi. Per entrambe le versioni abbiamo verificato il codice, mentre la distribuzione dei pacchetti resta da confermare.

[Fonte originale](https://github.com/Sank-kab/KaiVesper/commit/3690c25a179ff7f81a8e661f57fec5857b678d4c) · [Fonte complementare](https://github.com/Sank-kab/KaiVesper-Prep/commit/58a7a776ca85ed8d37c1b9c3f5446ddc7e57179c)

## Aggiornamento del 21 dicembre 2026 — I filtri della libreria passano al controller

Dopo la beta 0.7.1, nei sorgenti della **0.7.2 beta per console** del 20 dicembre arrivano nuovi comandi per filtrare la scheda Hosts. Si può passare dalla lista completa ai soli titoli Switch, Switch 2 o Switch 2 Edition usando la croce direzionale, lo stick sinistro o ZR. La modifica riguarda l’app sulla console, distinta da KaiVesper-Prep per Windows.

[Fonte originale](https://github.com/Sank-kab/KaiVesper/commit/cfee13db634c91f5baf5f38c4aa8a33db3a00047) · [Fonte 2](https://github.com/Sank-kab/KaiVesper/tree/v0.7.2-beta)
