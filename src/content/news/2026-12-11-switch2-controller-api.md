---
slug: "switch2-controller-api"
title: "Switch 2 Controller API: comandi via rete da Linux"
description: "API REST per inviare pulsanti, stick e macro a Switch 2 tramite Bluetooth da Linux."
date: "2026-12-11"
category: pc-accessori
featured: false
projects: ["switch2-controller-api"]
sources: ["https://github.com/msageha/switch2-controller-api","https://github.com/hannahbee91/nuxbt","https://github.com/msageha/switch2-controller-api/commit/99638fdebd822db0db7b71c7b62ea538d84391c9","https://github.com/msageha/switch2-controller-api/pull/19","https://github.com/msageha/switch2-controller-api/commit/1fa97a1c0f10a33b042e07f9dd3cda981e9c3601"]
cover: "images/covers/news/switch2-controller-api.svg"
coverAlt: "Switch 2 Controller API — Controller virtuale via HTTP"
---

Un progetto di msageha espone un controller virtuale per Switch 2 tramite API HTTP. La parte Bluetooth Classic è affidata a nuxbt, che emula un Pro Controller; l’API gestisce connessione, pulsanti, stick e sequenze di input. Il README indica Debian 13 e un adattatore BR/EDR. Non è un nuovo exploit.

## Limiti

Il servizio non ha autenticazione: chiunque sulla LAN può inviare comandi. Va isolato su una rete fidata. La configurazione BlueZ richiede un host dedicato e non è compatibile con container LXC isolati. La risposta HTTP di accettazione indica soltanto che il comando è in coda, non che sia arrivato alla console. Non risultano test indipendenti o una release binaria verificata.

[Repository e sorgenti](https://github.com/msageha/switch2-controller-api).

## Aggiornamento del 13 dicembre 2026

La PR #14, integrata il 13 dicembre, aggiunge una vera interfaccia web servita dall'API. Da smartphone o PC si possono usare pulsanti e stick virtuali, gestire la connessione e inviare macro senza scrivere richieste HTTP a mano. Il README documenta controlli su Host e Origin contro richieste provenienti da siti esterni, ma il servizio resta privo di autenticazione: non esporlo a Internet e utilizzarlo soltanto su una LAN fidata. Restano necessari Linux e l'adattatore Bluetooth; nessuna verifica indipendente su hardware.

[Fonte originale](https://github.com/msageha/switch2-controller-api/commit/99638fdebd822db0db7b71c7b62ea538d84391c9).

## Aggiornamento del 14 dicembre 2026

La PR 19, integrata il 14 dicembre, separa la gestione delle connessioni dalla lettura dello stato e corregge la perdita di input quando il trasporto è occupato. L'autore riferisce 108 test superati in Debian, ma non ha ancora verificato il comportamento Bluetooth su hardware reale. L'API va mantenuta su una rete fidata.

## Aggiornamento del 20 dicembre 2026 — Meno attesa quando la console ha già risposto

Se Switch 2 ha accettato il collegamento Bluetooth ma la riconnessione si interrompe in seguito, il programma Linux riprova senza allungare la pausa. L’attesa cresce solo quando la console non accetta la connessione.

[Fonte originale](https://github.com/msageha/switch2-controller-api/commit/1fa97a1c0f10a33b042e07f9dd3cda981e9c3601)
