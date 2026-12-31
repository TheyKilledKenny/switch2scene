---
slug: "ultranx2-updater"
title: "UltraNX2 Updater aggiorna la raccolta homebrew da un archivio locale"
description: "UltraNX2 Updater è un progetto separato dalla raccolta UltraNX2. Permette di scegliere tra un file ZIP già presente sulla scheda e una versione pubblicata online."
date: "2026-12-26"
category: homebrew
projects: ["ultranx2-updater"]
sources: ["https://github.com/Ultra-NX/UltraNX2-Updater","https://github.com/Ultra-NX/UltraNX2-Updater/commit/ce0e27b6f4db59007a5f544598bd1a93589758e7","https://github.com/Ultra-NX/UltraNX2-Updater/releases/tag/1.2.0","https://github.com/Ultra-NX/UltraNX2-Updater/releases/tag/1.3.0","https://github.com/Ultra-NX/UltraNX2-Updater/commit/cf4109064678e960f4d7180b18042e842407142c","https://github.com/Ultra-NX/UltraNX2-Updater/releases/tag/1.3.1"]
cover: "images/covers/news/ultranx2-updater.svg"
coverAlt: "UltraNX2 Updater — Aggiornare la raccolta"
---

UltraNX2 Updater è un progetto separato dalla raccolta UltraNX2. Permette di scegliere tra un file ZIP già presente sulla scheda e una versione pubblicata online.

## Aggiornare la raccolta

L’utilità deriva dall’aggiornatore di kaiHEN. Dopo aver copiato i file può chiedere a kaiHEN di ricaricarsi senza un riavvio completo della console.

## Che cosa serve

Serve una versione di kaiHEN con supporto alla ricarica a caldo. Il firmware di riferimento è 23.0.1, ma il solo numero del firmware non basta per stabilire se la funzione sia presente.

L’aggiornamento riguarda i file della raccolta. Il progetto non estende la compatibilità a nuovi firmware. Non abbiamo provato il programma su console.

[Documentazione del progetto](https://github.com/Ultra-NX/UltraNX2-Updater)

[Fonte 1](https://github.com/Ultra-NX/UltraNX2-Updater/commit/ce0e27b6f4db59007a5f544598bd1a93589758e7)

## Aggiornamento del 27 dicembre 2026 — Versione 1.2.0

Il progetto distribuisce l’aggiornatore in formato NRO. La sua numerazione è indipendente da quella della raccolta UltraNX2.

[Versione 1.2.0 su GitHub, 26 dicembre 2026](https://github.com/Ultra-NX/UltraNX2-Updater/releases/tag/1.2.0)

## Aggiornamento del 30 dicembre 2026 — La 1.3.0 segue il nuovo updater di kaiHEN

La release del 30 dicembre aggiorna la base del progetto a kaiHEN Updater 1.0.1 e include un NRO. Un commit successivo alla pubblicazione rende esplicita la richiesta di conferma quando la versione disponibile della raccolta è più vecchia di quella installata, consentendo di scegliere se tornare indietro. Questa modifica è nei sorgenti: non è confermata nel pacchetto 1.3.0. Non sono stati verificati nuovi firmware né eseguiti test sulla console.

[Release originale](https://github.com/Ultra-NX/UltraNX2-Updater/releases/tag/1.3.0) · [Modifica nei sorgenti](https://github.com/Ultra-NX/UltraNX2-Updater/commit/cf4109064678e960f4d7180b18042e842407142c)

## Aggiornamento del 31 dicembre 2026 — Disponibile la 1.3.1

La release 1.3.1 del 31 dicembre alle 04:00 UTC corregge l'ordinamento delle versioni: una release candidate (RC) deve essere considerata precedente alla corrispondente versione stabile. GitHub elenca il file NRO. Il requisito di kaiHEN e il firmware di riferimento restano quelli indicati sopra; non abbiamo testato l'aggiornamento sulla console.

[Release 1.3.1](https://github.com/Ultra-NX/UltraNX2-Updater/releases/tag/1.3.1)
