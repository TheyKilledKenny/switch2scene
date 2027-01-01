---
slug: "retroarch-libounce"
title: "RetroArch su Switch 2: nightly upstream e correzioni alla chiusura dei core"
description: "Le build notturne upstream per Switch 2 sono distinte dal fork RetroArch-S2. Una correzione nei sorgenti riguarda la chiusura dei core dinamici."
date: "2027-01-01"
category: emulatori
featured: false
projects: ["retroarch-libounce"]
sources: ["https://github.com/libretro/RetroArch","https://github.com/libretro/RetroArch/commit/375ce491454defa430cc6ae3bf737a186534bd52","https://buildbot.libretro.com/nightly/nintendo/switch2/libounce/","https://github.com/fsmirne/ns2-homebrew-store/commit/f1c0222827556069eb6881e603952297979f0f1e"]
cover: "images/covers/news/retroarch-libounce.svg"
coverAlt: "RetroArch libounce — Nightly e gestione dei core"
---

Il progetto Libretro mantiene build notturne di RetroArch per Switch 2 basate su libounce. Non sono le release numerate del fork retroarch-s2 di NerdsMcGee. L'elenco del buildbot mostra pacchetti datati fino al 30 dicembre; il catalogo indipendente ns2-homebrew-store segnala anche la nightly 1.22.2.20261231, non confermata direttamente nell'elenco consultato.

## Correzione nei sorgenti

Il commit integrato alle 00:23 italiane del 1 gennaio modifica la chiusura delle librerie dei core: su Switch 2 viene ripulito lo stato conservato da libstdc++ prima che il core venga rimosso dalla memoria, anche per il run-ahead, il preload e le sessioni secondarie. È un intervento di affidabilità, non una nuova misura di prestazioni. Non è confermata la presenza della correzione nell'ultima nightly disponibile né sono stati eseguiti test su console. Serve un ambiente homebrew funzionante; firmware specifico non accertato.

[Sorgenti](https://github.com/libretro/RetroArch/commit/375ce491454defa430cc6ae3bf737a186534bd52) · [Buildbot upstream](https://buildbot.libretro.com/nightly/nintendo/switch2/libounce/)

## Aggiornamento del 1° gennaio 2027 — Confermata la nightly del 31 dicembre

L'indice ufficiale del buildbot ora mostra l'archivio datato 31 dicembre 2026, di circa 337.000 KB, con ultima modifica alle 01:04 secondo l'orario visualizzato dal server (fuso non indicato). È quindi confermata la presenza del pacchetto del 31 dicembre. Non è confermata l'inclusione della correzione ai core integrata successivamente nei sorgenti, né sono stati scaricati o provati i binari.

[Indice ufficiale del buildbot](https://buildbot.libretro.com/nightly/nintendo/switch2/libounce/)
