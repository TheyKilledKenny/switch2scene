---
slug: "launcher-lingua-mod-salvataggi"
title: "N Launcher in italiano, KaiVesper configura kaiHEN e BreRun protegge i salvataggi"
description: "Tre game manager introducono novità concrete: lingua dei giochi, configurazione integrata e recupero più prudente dei salvataggi."
date: "2026-12-01"
category: loaders
featured: false
projects: ["n-launcher", "kaivesper", "nx2-brerun", "iz2s"]
sources: ["https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.27", "https://github.com/davidkalil10/n-launcher/releases/tag/v0.0.28", "https://github.com/Sank-kab/KaiVesper/releases/tag/v0.5.0-beta", "https://github.com/byizmysh/nx2-brerun/releases/tag/v0.8.18", "https://github.com/byizmysh/IZ2S-Platform/releases/tag/v0.4.0"]
---

Non sono solo nx2-flow e nx2-layered a evolversi. Anche gli altri game manager hanno ricevuto aggiornamenti che cambiano concretamente l'esperienza di utilizzo.

## 🇮🇹 N Launcher: gioca nella tua lingua

N Launcher 0.0.28 introduce la possibilità di scegliere la lingua dei giochi Switch 2 in formato NUP indipendentemente da quella della console. Una novità particolarmente comoda per chi mantiene il sistema in inglese per esigenze di compatibilità con il percorso di attivazione di kaiHEN.

Tra le lingue disponibili c'è anche l'italiano, purché il gioco disponga delle relative risorse. La funzione è dichiarata verificata su console. La precedente 0.0.27 migliora inoltre la rilevazione della memoria libera durante il gioco e il ripristino dei salvataggi LayeredFS.

## 🎨 KaiVesper: le impostazioni di kaiHEN direttamente sulla console

Con 0.5.0 beta il game manager supporta la sostituzione completa della RomFS introdotta nelle release ufficiali di kaiHEN. Integra anche un pannello per gestire le impostazioni di LayeredFS, il tasto di apertura di hbmenu e l'abilitazione delle API per i plugin.

Arrivano comandi più chiari per il ripristino dei salvataggi originali e il riconoscimento sperimentale delle immagini RomFS suddivise per FAT32. Quest'ultima funzione non è ancora stata testata su una microSD FAT32 reale. Alcune funzionalità avanzate continuano a richiedere la build modificata di kaiHEN preparata dal progetto.

## 💾 NX2 BreRun: recupero più sicuro

La versione 0.8.18 verifica che i file del gioco non siano più presenti nell'area del titolo ospitante prima di ripristinare i suoi salvataggi. Se incontra file ancora in uso o registrazioni di recupero in conflitto, interrompe l'operazione e conserva le informazioni necessarie per ritentare.

Il launcher mostra inoltre l'avanzamento delle operazioni e permette di esportare i log diagnostici. Sono miglioramenti meno appariscenti di una nuova interfaccia, ma particolarmente importanti quando sono in gioco ore di progressi.

Tutti e tre restano sperimentali. Un indicatore di compatibilità o un ripristino più prudente non elimina i rischi per i salvataggi.
