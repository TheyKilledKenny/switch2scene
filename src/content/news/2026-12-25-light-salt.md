---
slug: "light-salt"
title: "Lite Salt misura FPS e risoluzione dei giochi su Switch 2"
description: "Lite Salt fornisce i dati agli overlay dopo la rimozione del contatore FPS da kaiHEN. Il progetto distribuisce i sorgenti."
date: "2026-12-25"
category: homebrew
projects: ["light-salt"]
sources: ["https://github.com/ppkantorski/light-salt","https://github.com/ppkantorski/light-salt/commit/99461a3d52d7080aa3f21e76f0c92bfd39203f30","https://github.com/ppkantorski/Lite-Salt","https://github.com/capibawa/nx2-imgui/releases/tag/v0.11.1","https://github.com/ppkantorski/Lite-Salt/commit/3cd26acb0e7a1c09fcac5ffb492543b962c63eaa"]
cover: "images/covers/news/light-salt.svg"
coverAlt: "Light Salt — FPS e risoluzione nei giochi"
---

Lite Salt fornisce i dati agli overlay dopo la rimozione del contatore FPS da kaiHEN. Il progetto distribuisce i sorgenti.

## Anteprima del 25 dicembre 2026

Light Salt nasce per mostrare quanti fotogrammi produce un gioco e a quale risoluzione disegna la scena. Il progetto di ppkantorski sposta il lavoro di misura dentro il gioco e lascia a un pannello come Status Monitor il compito di mostrare i dati.

## FPS e risoluzione nei giochi

Un gioco può mantenere la stessa frequenza dei fotogrammi abbassando la risoluzione nelle scene più pesanti. Per questo leggere entrambi i valori è utile. Il progetto registra anche la durata degli ultimi dieci fotogrammi, così si possono individuare brevi irregolarità che una media nasconderebbe.

## Che cosa serve

La proposta 86 di kaiHEN descrive il supporto ai plugin nei giochi a 64 bit delle due generazioni. Dipende da altre due modifiche ancora in revisione. Il firmware di riferimento per kaiHEN è 23.0.1.

I sorgenti sono pubblici. La proposta è ancora aperta e la verifica su console resta da completare. Chi usa la versione ufficiale di kaiHEN non può dare per scontata la disponibilità di queste funzioni.

[Documentazione del progetto](https://github.com/ppkantorski/light-salt)

[Modifica originale](https://github.com/ppkantorski/light-salt/commit/99461a3d52d7080aa3f21e76f0c92bfd39203f30)

[Proposta 86 di kaiHEN](https://github.com/ouncebrew/kaihen/pull/86)

## Aggiornamento del 29 dicembre 2026 — Il progetto si presenta come Lite Salt

La modifica 86 è entrata nel codice di kaiHEN il 28 dicembre. Sulle nuove build il conteggio degli FPS passa a Lite Salt. Il modulo misura anche le risoluzioni utilizzate dal gioco, mentre un overlay come Status Monitor mostra i dati sullo schermo.

Il repository indica kaiHEN 1.0.0 o successivo. Al 29 dicembre sono disponibili i sorgenti di Lite Salt, senza pacchetti nella sezione release. Con nx2-imgui 0.11.1 si recupera il contatore FPS, ma manca ancora il valore del carico CPU.

[Fonte 1](https://github.com/ppkantorski/Lite-Salt) · [Fonte 2](https://github.com/capibawa/nx2-imgui/releases/tag/v0.11.1)

## Aggiornamento del 30 dicembre 2026

Il commit del 30 dicembre alle 12:44 UTC corregge il conteggio con VRR: un fotogramma ripresentato subito non viene contato due volte, anche grazie al conteggio delle liste di comandi GPU. L'autore cita Cyberpunk 2077 e The Witcher 3 come esempi. Lite Salt misura, non sblocca gli FPS; interessa i giochi a 64 bit di entrambe le generazioni eseguiti su Switch 2. Nessun pacchetto pubblicato verificato.

[Modifica nei sorgenti](https://github.com/ppkantorski/Lite-Salt/commit/3cd26acb0e7a1c09fcac5ffb492543b962c63eaa)
