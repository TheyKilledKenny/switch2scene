---
slug: "warthog-switch2"
title: "Halo Combat Evolved su Switch 2: Warthog prepara il porting nativo"
description: "Il porting di Halo: Combat Evolved per kaiHEN punta a grafica nativa e multiplayer, ma attende test interattivi su console."
date: "2026-12-11"
category: porting
featured: false
projects: ["warthog-switch2"]
sources: ["https://github.com/thedavidweng/warthog-switch2","https://github.com/thedavidweng/warthog-switch2/blob/main/docs/status-matrix.md","https://github.com/thedavidweng/warthog-switch2/releases/tag/switch2-v0.9.2-beta.1","https://github.com/thedavidweng/warthog-switch2/commit/d179525e436dc67b3138beea423995d24beae009","https://github.com/thedavidweng/warthog-switch2/commit/38351b9ac85f52ffb444f1d27939d718397f7925"]
cover: "images/covers/news/warthog-switch2.svg"
coverAlt: "Warthog Switch 2 — Halo CE: porting nativo in sviluppo"
---

Warthog for Switch 2 è un fork del porting Switch di Chupathingy, basato sulla decompilazione di Halo: Combat Evolved. Il progetto mira a eseguire il gioco direttamente come homebrew AArch64 sotto kaiHEN, senza emulatore Xbox.

## Grafica e multiplayer

Il codice usa Drako3D e UAM2 per la grafica Ampere. Sono previste modalità fino a 4K60 in dock e 120 Hz a risoluzioni inferiori, oltre a giroscopio, multiplayer locale, GameShare e collegamenti con le altre piattaforme Chupathingy. Sono obiettivi e funzionalità implementate secondo la documentazione, non prestazioni dimostrate su console.

## Stato reale del progetto

Il README dichiara build, controlli dei pacchetti, test host e trasferimento FTP riusciti. Restano da verificare campagna, rendering, input e rete su Switch 2 reale prima della prima versione stabile. La disponibilità di un pacchetto pubblico non è stata verificata direttamente.

Servono kaiHEN, hbmenu in modalità applicazione e i dati del proprio disco Xbox originale di Halo CE. Le mappe MCC non sono supportate; il repository non include i dati del gioco.

[Repository e sorgenti](https://github.com/thedavidweng/warthog-switch2).

## Aggiornamento del 15 dicembre 2026

La preview scaricabile 0.9.2-beta.1 conferma il supporto al giroscopio, al mouse ottico Joy-Con 2 e miglioramenti Drako3D. Il giroscopio Pro Controller è stato provato su console dall'autore; il README principale conserva uno stato più prudente, con verifiche multiplayer e rendering ancora pendenti. Non è una release stabile. Richiede dati Halo originali e kaiHEN.

- [Release originale](https://github.com/thedavidweng/warthog-switch2/releases/tag/switch2-v0.9.2-beta.1)

## Aggiornamento del 18 dicembre 2026

Il commit corregge l'offset del menu per la build nightly guest e aggiunge un mirror musl in caso di errore di trasporto, senza ignorare la verifica dell'impronta. Non è una nuova release.

[Fonte](https://github.com/thedavidweng/warthog-switch2/commit/d179525e436dc67b3138beea423995d24beae009).

## Aggiornamento del 1° gennaio 2027

Il 1° gennaio i sorgenti sono stati allineati al porting upstream ChupathingyCE e al nuovo codice del motore. Il commit aggiorna anche la libreria libc e le funzioni di accesso ai file per la build Switch 2. La preview 0.9.2-beta.1 rimane l'ultima release pubblica: gli archivi release e debug sono confermati, ma le nuove modifiche non risultano in un pacchetto successivo. Restano da verificare campagna, rendering e multiplayer su hardware.

[Commit originale](https://github.com/thedavidweng/warthog-switch2/commit/38351b9ac85f52ffb444f1d27939d718397f7925).
