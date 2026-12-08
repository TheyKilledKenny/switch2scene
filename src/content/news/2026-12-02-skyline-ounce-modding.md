---
slug: "skyline-ounce-modding"
title: "Skyline-Ounce: un altro passo verso le mod avanzate su Switch 2"
description: "Kurumuz adatta il noto framework di hooking e plugin all'ambiente kaiHEN."
date: "2026-12-02"
category: modding
featured: false
projects: ["skyline-ounce","exlaunch-ounce","kaihen"]
sources: ["https://github.com/kurumuz/skyline-ounce","https://github.com/ouncebrew/exlaunch-ounce","https://github.com/ouncebrew/kaihen/releases/tag/20261201.1","https://github.com/ouncebrew/kaihen/issues/69"]
cover: "images/covers/news/skyline-ounce-modding.svg"
coverAlt: "Skyline — Mod Switch 1 a 32 bit"
---

Dopo exlaunch-ounce, anche Skyline si affaccia sulla scena Nintendo Switch 2. Il porting di kurumuz permette agli sviluppatori di sperimentare plugin che intervengono sul codice dei giochi durante l'esecuzione.

## 🛠️ Perché è importante?

Una semplice sostituzione di texture o risorse non consente di cambiare il comportamento interno di un gioco. Framework come Skyline offrono invece strumenti per collegarsi alle funzioni del programma e applicare modifiche al codice, sfruttando le capacità che kaiHEN mette a disposizione.

La documentazione del porting cita un test con The Legend of Zelda: Ocarina of Time: una patch di memoria, un hook di funzione e un inline hook avrebbero funzionato. Si tratta di test dichiarati dall'autore, non di una conferma di compatibilità generale.

## Stato del progetto

Il codice sorgente è disponibile, ma non risulta una release binaria taggata alla verifica. I plugin devono essere compatibili con il gioco e con l'ambiente Switch 2: quelli della prima Switch non funzionano necessariamente senza adattamenti.

È una novità rivolta soprattutto agli sviluppatori. Non costituisce un nuovo exploit kernel o un cheat manager pronto all'uso.

## Aggiornamento — 8 dicembre 2026

Nella issue #69 di kaiHEN uno sviluppatore descrive un PoC per eseguire le vecchie mod Skyline a 32 bit. Il test dichiarato su firmware 23.0.1 riguarda Mario Kart 8 Deluxe 3.0.3 con CTGPDX 1.1.1: menu e circuiti personalizzati funzionanti, grazie a uno strato di compatibilità che traduce le operazioni di memoria attese da Skyline nelle primitive disponibili in kaiHEN. La build 20261202.1 citata dall'autore non è confermata come release ufficiale. La proposta di integrare un modulo opzionale resta aperta: non è una release del porting Skyline-Ounce, né compatibilità universale o un nuovo jailbreak.
