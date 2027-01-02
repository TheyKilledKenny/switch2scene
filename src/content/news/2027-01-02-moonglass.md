---
slug: "moonglass"
title: "Moonglass porta Spotify su Switch 2: arriva la prima versione di prova"
description: "Un lettore non ufficiale con Spotify Connect, controlli touch e fisici, coda e testi opzionali. Richiede Spotify Premium."
date: "2027-01-02"
category: homebrew
featured: false
projects: ["moonglass"]
sources: ["https://github.com/appleforever11/moonglass/blob/main/README.md","https://github.com/appleforever11/moonglass/commit/6683c3ce07234b731902dac2c5df3a1aeb4e0bd2","https://github.com/appleforever11/moonglass/releases/tag/v0.1.0"]
cover: "images/covers/news/moonglass.svg"
coverAlt: "Moonglass 0.1.0 — Spotify sulla console"
---

Moonglass è un'app non ufficiale che permette di ascoltare Spotify su Nintendo Switch 2 senza dover usare il telefono come lettore. Il telefono può comunque controllare la riproduzione tramite Spotify Connect, la funzione che permette di scegliere su quale dispositivo ascoltare la musica. La prima versione di prova, **0.1.0**, è stata pubblicata il 2 gennaio alle 02:48 italiane.

## Che cosa permette di fare

Si può scegliere un brano, gestire la coda, il volume e la riproduzione casuale, usando i pulsanti della console o il touch screen. Sono previsti anche i testi delle canzoni, disattivati inizialmente. L'autore dichiara un'interfaccia a 1080p e 60 fotogrammi al secondo. Non è possibile ascoltare la musica mentre si gioca ad altri titoli.

Serve una Switch 2 già in grado di eseguire app non ufficiali tramite kaiHEN 1.0.0, un abbonamento Spotify Premium, un telefono sulla stessa rete Wi-Fi e 400 MB liberi sulla microSD. L'app non è affiliata a Spotify o Nintendo. La prima configurazione richiede l'associazione con il proprio account: non condividere chiavi o file di accesso.

## Approfondimento tecnico

Moonglass utilizza una variante di NX2PC 0.5.5, lo strato Linux per Switch 2, e un ambiente basato su pacchetti Debian per eseguire il player originale di Spotify, scaricato dal servizio stesso. Il progetto usa LKL, libounce e kaiHEN. I testi opzionali provengono da LRCLIB, al quale vengono inviati titolo, artista e durata. I log possono contenere dati della rete locale e la cartella di accesso va tenuta privata.

GitHub elenca la pre-release 0.1.0 con l'archivio Moonglass-0.1.0.zip e i sorgenti Debian. L'autore dichiara una prova su una console; sospensione, sessioni lunghe e touch non sono stati collaudati a fondo. Non abbiamo scaricato il pacchetto o effettuato test indipendenti. Il firmware numerico non è precisato e Spotify potrebbe modificare o interrompere l'accesso al proprio servizio.

[Repository e documentazione](https://github.com/appleforever11/moonglass) · [Pre-release 0.1.0](https://github.com/appleforever11/moonglass/releases/tag/v0.1.0)
