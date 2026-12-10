---
slug: "totk-switch2pro-gyro"
title: "TOTK Recomp: giroscopio wireless con il Pro Controller 2"
description: "Patch sperimentale per Windows con calibrazione del movimento e protocollo DSU."
date: "2026-12-10"
category: pc-accessori
featured: false
projects: ["totk-switch2pro-gyro"]
sources: ["https://github.com/niubdpq/totk-switch2pro-gyro","https://github.com/valentderah/totk-pc-recomp/releases/tag/v0.5.2"]
cover: "images/covers/news/totk-switch2pro-gyro.svg"
coverAlt: "TOTK Recomp — Giroscopio Pro Controller 2"
---

Il progetto pubblicato il 9 dicembre da niubdpq aggiunge il giroscopio wireless del Pro Controller 2 a Tears of the Kingdom Recomp su Windows. Il fork di ConnectYourPro2 trasmette i movimenti tramite DSU, mentre una modifica del runtime Recomp li interpreta direttamente.

## Calibrazione dedicata

Una utility grafica misura gli errori a riposo e calibra gli assi con sei rotazioni guidate. Permette anche di regolare sensibilità e modello di movimento durante la prova, salvando un profilo per il controller. Il runtime viene compilato localmente senza distribuire file del gioco.

Il maintainer dichiara test in gioco con Recomp 0.5.2, runtime x86-64-v3 e gioco 1.4.3. Il nuovo installer consolidato è stato esaminato ma non eseguito su Windows. Non sono confermate altre versioni, controller o architetture; non è una funzione ufficiale di Recomp e non riguarda l'esecuzione di homebrew sulla console. Conservare il backup dei propri file prima di modificare il runtime.
