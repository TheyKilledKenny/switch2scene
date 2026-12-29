---
slug: "segarally-switch2"
title: "Sega Rally Championship: l'arcade del 1995 gira su Switch 2 con Vulkan"
description: "Il kit adatta sega-rally-recomp a Switch 2. L'autore dichiara 57,5 FPS stabili, formato panoramico e vibrazione su console reale."
date: "2026-12-29"
category: porting
projects: ["segarally-switch2"]
sources: ["https://github.com/Paskale84/segarally-switch2-kit","https://github.com/Paskale84/segarally-switch2-kit/commit/316e3efce4b2af45ffc3deb6cb73995c06b91460","https://github.com/LaurentGarcia/sega-rally-recomp"]
cover: "images/covers/news/segarally-switch2.svg"
coverAlt: "Sega Rally Championship — Arcade Model 2 su Switch 2"
---

Il 29 dicembre Paskale84 ha pubblicato il kit di adattamento di sega-rally-recomp, progetto di LaurentGarcia per la ricompilazione statica del classico Model 2 del 1995. Il gioco viene compilato come codice nativo e la grafica 3D è disegnata tramite Vulkan.

## La pista a velocità arcade

L'autore riferisce che la 0.4 è stata compilata e provata su console reale con audio, vibrazione e 16:9 funzionanti. La misura di 57,5 FPS stabili per quasi quattro minuti riguarda la precedente 0.3: corrisponde alla frequenza della scheda arcade originale. Il kit separa gioco, audio e grafica su tre core e supporta un aumento della risoluzione interna fino a quattro volte quella originale. Il formato panoramico mostra più pista senza stirare l'immagine, ma può far comparire improvvisamente elementi ai lati.

## Disponibilità e requisiti

Sono pubblicati patch e script, non un eseguibile pronto o le ROM. Servono kaiHEN, i dati della propria copia della revisione B e un ambiente Linux o WSL con Docker. Non è indicato un firmware numerico. Le prestazioni sono dichiarazioni dell'autore, non test indipendenti.

[Repository e sorgenti](https://github.com/Paskale84/segarally-switch2-kit) · [Modifica verificata](https://github.com/Paskale84/segarally-switch2-kit/commit/316e3efce4b2af45ffc3deb6cb73995c06b91460) · [Progetto originale](https://github.com/LaurentGarcia/sega-rally-recomp)
