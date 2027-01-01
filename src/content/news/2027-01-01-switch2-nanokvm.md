---
slug: "switch2-nanokvm"
title: "NanoKVM Go+: video e controllo remoto di Switch 2"
description: "Un progetto indipendente usa un NanoKVM come acquisitore e controller cablato; l'autore riporta una prova a 1080p60."
date: "2027-01-01"
category: pc-accessori
projects: ["switch2-nanokvm"]
sources: ["https://github.com/Dviros/switch2-nanokvm"]
cover: "images/covers/news/switch2-nanokvm.svg"
coverAlt: "switch2-nanokvm — Video e controller remoto"
---

Il progetto switch2-nanokvm di Dviros, documentato il 1° gennaio, permette di acquisire lo schermo e inviare comandi a Switch 2 tramite NanoKVM Go o Go+. Non richiede una modifica della console.

## Cosa è stato provato

L'autore riporta su una console 23.0.0 e un Go+ la cattura a 1920 × 1080 e 60 fps per otto secondi senza perdita di fotogrammi, il riconoscimento dei pulsanti e degli stick e il risveglio dallo standby. Il server MCP espone screenshot e comandi di controllo anche a un assistente AI. Non sono verifiche indipendenti né prove su tutti i modelli.

Non sono supportati movimento, vibrazione e NFC; non è possibile spegnere, riavviare o accendere da spenta la console attraverso il pulsante POWER virtuale. L'accesso al KVM equivale al controllo della console: limitarlo a persone e reti fidate. L'autore sconsiglia l'aggiornamento firmware dock Nintendo con il dispositivo collegato. Il firmware sperimentale del dock non è necessario alle funzioni base.

[Repository e sorgenti](https://github.com/Dviros/switch2-nanokvm).
