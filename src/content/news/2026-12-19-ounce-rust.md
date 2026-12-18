---
slug: "ounce-rust"
title: "Ounce, una libreria Rust per chi sviluppa homebrew su Switch 2"
description: "Il progetto di nonrg studia come far comunicare le applicazioni con i servizi di sistema. È un lavoro sperimentale distinto da libounce."
date: "2026-12-19"
category: homebrew
projects: ["ounce-rust"]
sources: ["https://gitlab.com/nonrg/ounce","https://gitlab.com/nonrg/ounce/-/commit/2b0d31b6bef002e3ee5d89a3025dbea83aee88c6"]
cover: "images/covers/news/ounce-rust.svg"
coverAlt: "Ounce per Rust — Libreria per sviluppatori"
---

Chi scrive homebrew in Rust ha un nuovo progetto da seguire. **Ounce** di nonrg è una libreria sperimentale per lo spazio utente di Switch 2. L’autore la presenta come un progetto di apprendimento, distinto da libounce.

## A cosa serve la comunicazione tra processi

Un’applicazione può chiedere a un servizio di sistema di svolgere un’operazione e riceverne il risultato. Il meccanismo che permette di scambiare queste richieste e risposte si chiama IPC. Proprio la progettazione di questa parte compare nell’aggiornamento del **18 dicembre**, insieme a una riorganizzazione del codice.

Per ora l’interesse è soprattutto per chi sviluppa. La voce «kernel» nel titolo della modifica identifica l’area del codice interessata. Da sola non dimostra l’accesso al kernel della console. Mancano ancora indicazioni verificabili sui firmware compatibili e sui test su hardware reale.
