---
slug: "kirikiroid2-nx2"
title: "Kirikiroid2-NX2 1.0.3: le visual novel incontrano il mouse dei Joy-Con 2"
description: "Port per Switch 2 del motore Kirikiroid2, con binario NRO dedicato e controllo ottico dei Joy-Con 2."
date: "2026-12-11"
category: homebrew
featured: false
projects: ["kirikiroid2-nx2"]
sources: ["https://github.com/pdapandapda/Kirikiroid2-NX2/releases/tag/1.0.3","https://github.com/pdapandapda/Kirikiroid2-NX2","https://github.com/Erige005/Kirikiroid2-NX"]
cover: "images/covers/news/kirikiroid2-nx2.svg"
coverAlt: "Kirikiroid2-NX2 1.0.3 — Mouse ottico Joy-Con 2"
---

Le visual novel costruite sul motore **KiriKiri2** arrivano anche su Nintendo Switch 2 attraverso **Kirikiroid2-NX2**. Il progetto di pdapanda è un **fork** del port Switch 1 di Erige005, non un nuovo emulatore di giochi Nintendo. Lavora con script TJS2, KAG/KAGEX e archivi XP3 già supportati dalla famiglia Kirikiroid2.

## Release 1.0.3: un Joy-Con 2 come mouse

La [release del 6 dicembre 2026](https://github.com/pdapandapda/Kirikiroid2-NX2/releases/tag/1.0.3) include **due binari NRO distinti**, per Switch 1 e per Switch 2. La novità più interessante è il **mouse ottico dei Joy-Con 2**: secondo le note di rilascio, un Joy-Con staccato e fatto scorrere su una superficie piatta controlla il puntatore, nell'interfaccia e nei giochi. È stata corretta anche una finestra d'errore di script che compariva premendo il pulsante di uscita in-game.

Il repository documenta inoltre touchscreen, Joy-Con e supporto a numerosi formati multimediali. Rimangono limiti nella compatibilità con alcuni plugin KiriKiri e nei dialoghi di sistema; non abbiamo verificato indipendentemente l'esecuzione di una specifica visual novel su Switch 2.

## Requisiti e differenze rispetto all'originale

La documentazione del port originale riguarda **Switch 1 con Atmosphère**. Il fork aggiunge un percorso di compilazione con **ounce-devkit** per Switch 2: per quest'ultima piattaforma occorre un ambiente homebrew/kaiHEN compatibile, il cui firmware numerico non è dichiarato nelle note della release. I giochi non sono inclusi e devono provenire da copie legittimamente possedute.

[Release e binari per entrambe le console](https://github.com/pdapandapda/Kirikiroid2-NX2/releases/tag/1.0.3). [Repository originale di Erige005](https://github.com/Erige005/Kirikiroid2-NX).
