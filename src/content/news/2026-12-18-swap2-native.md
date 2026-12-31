---
slug: "swap2-native"
title: "Swap2-Native: Giochi Switch 2 nativi su Android"
description: "Giochi Switch 2 nativi su Android"
date: "2026-12-18"
category: porting
featured: false
projects: ["swap2-native"]
sources: ["https://github.com/mamcjr/Swap2-Native","https://github.com/mamcjr/Swap2-Turnip","https://github.com/mamcjr/Swap2-Native/releases/tag/v0.2.7-beta","https://github.com/mamcjr/Swap2-Native/releases/tag/v0.2.8-beta","https://github.com/mamcjr/Swap2-Native/releases/tag/v0.2.8.1-beta","https://github.com/mamcjr/Swap2-Native/commit/46882ffdcf7f0766471d147311bf1f361bc15ace","https://github.com/mamcjr/Swap2-Native/commit/224df786ce7b4a613863a76743782f2b59c421f7","https://github.com/mamcjr/Swap2-Native/commit/b6c263d0bf013262ab43bd5f4bf5da67d033a566","https://github.com/mamcjr/Swap2-Native/commit/3e917019dcdf7e09ff40abcdddb61bef09ebdddf"]
cover: "images/covers/news/swap2-native.svg"
coverAlt: "Swap2-Native — Giochi Switch 2 nativi su Android"
---

Fork di Banana Native con esecuzione ARM64 e NVN2 su Vulkan. Il progetto Turnip associato offre un driver Adreno personalizzato.

## Requisiti e limiti

Sperimentale, dump personale; prestazioni variabili, test dichiarati su due telefoni.

[Fonte originale](https://github.com/mamcjr/Swap2-Native)

[Fonte originale](https://github.com/mamcjr/Swap2-Turnip)

## Aggiornamento del 18 dicembre 2026 — beta 0.2.7

La beta introduce la conversione delle texture BC verso ASTC/EAC per GPU Mali e Xclipse. Per Pokopia 3.0.0 l'autore riferisce un risparmio di circa 900 MiB e un test su Redmi Note 12 Pro+ con Mali-G68 e driver PanVK, senza arresto per memoria insufficiente. Non è una garanzia di compatibilità generale: il README mantiene requisiti conservativi per Snapdragon e 12–16 GB di RAM. Android 13 o successivo, dump personale compatibile; non serve un firmware della console per l'esecuzione sul telefono. Nessun test indipendente verificato.

[Release beta 0.2.7](https://github.com/mamcjr/Swap2-Native/releases/tag/v0.2.7-beta)

## Aggiornamento del 29 dicembre 2026 — Swap2-Native 0.2.8-beta: meno blocchi e nuovi profili ancora sperimentali

La beta del 29 dicembre interviene sui blocchi iniziali di Donkey Kong Bananza, sullo sfarfallio della vegetazione in Ocarina of Time e su una scena nera di Yoshi. Cambia il formato degli shader: al primo avvio ogni gioco deve ricostruire la propria cache. Il sistema gestisce meglio la pressione sulla memoria e alcuni limiti delle GPU Mali.

Resident Evil Requiem e Final Fantasy VII Rebirth raggiungono le prime scene 3D, rispettivamente a circa 4–13 e 1–4 FPS secondo l'autore: non sono ancora giocabili. Il maintainer dichiara di aver provato questa build su POCO F7 Ultra soltanto con Ocarina of Time e Bananza; le nuove mesh shader di Yoshi non sono state testate su telefono. La release elenca l'APK nelle note con checksum, ma non abbiamo scaricato il pacchetto. Occorrono Android e i dati della propria copia compatibile, non un firmware della console.

[Note della release](https://github.com/mamcjr/Swap2-Native/releases/tag/v0.2.8-beta)

## Aggiornamento del 30 dicembre 2026 — Frame generation e cache grafica su Android

La pre-release 0.2.8.1-beta, pubblicata il 29 dicembre alle 18:21 UTC, introduce il generatore di fotogrammi S2NFG per Zelda: Ocarina of Time. Su POCO F7 Ultra con Swap2-Turnip l'autore riferisce circa 29 FPS del gioco e 57–60 immagini diverse mostrate al secondo: non aumenta la velocità della simulazione. Ripristinata anche la preparazione grafica di Mario Tennis Fever. APK e checksum sono elencati nella release; non abbiamo provato il pacchetto. Il 30 dicembre, una modifica successiva nei sorgenti verifica un campione della cache prima di rifare il lavoro grafico: sullo stesso telefono l'autore misura 0,6 secondi anziché 15 per Ocarina dopo un aggiornamento dell'app. Il miglioramento non è confermato nell'APK già distribuito e una libreria shader nuova richiede ancora la preparazione completa.

[Pre-release 0.2.8.1-beta](https://github.com/mamcjr/Swap2-Native/releases/tag/v0.2.8.1-beta) · [Test nei sorgenti del 30 dicembre](https://github.com/mamcjr/Swap2-Native/commit/224df786ce7b4a613863a76743782f2b59c421f7) · [Modifiche al runtime](https://github.com/mamcjr/Swap2-Native/commit/46882ffdcf7f0766471d147311bf1f361bc15ace)

## Aggiornamento del 31 dicembre 2026 — Street Fighter 6: una partita a 52–60 FPS, ma la GPU può ancora bloccarsi

Nelle prove del codice 0.2.9 del 30 dicembre il tutorial World Tour ha nuovamente provocato un blocco GPU. Al riavvio il passaggio è riuscito e l'autore ha ottenuto una partita Versus a 52–60 FPS con immagine corretta. Un altro test dell'APK su telefono caldo riportava 28–50 FPS: non è una prestazione garantita. Il merge #73 del 31 dicembre corregge inoltre la schermata di preparazione quando si riprova dopo un errore, ristabilendo il collegamento al servizio. Sono modifiche nei sorgenti; la pre-release pubblica già verificata resta la 0.2.8.1-beta. Le librerie degli altri giochi e la stabilità prolungata non sono ancora accertate.

[Fonte 1](https://github.com/mamcjr/Swap2-Native/commit/b6c263d0bf013262ab43bd5f4bf5da67d033a566) · [Fonte 2](https://github.com/mamcjr/Swap2-Native/commit/3e917019dcdf7e09ff40abcdddb61bef09ebdddf)
