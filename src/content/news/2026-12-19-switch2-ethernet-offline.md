---
slug: "switch2-ethernet-offline"
title: "Switch 2 Offline Ethernet collega console e PC senza uscire su Internet"
description: "Lo strumento per Windows controlla l’isolamento della rete e segnala se il computer rischia di inoltrare il traffico."
date: "2026-12-19"
category: pc-accessori
projects: ["switch2-ethernet-offline"]
sources: ["https://github.com/Loki491/switch2-ethernet-offline","https://github.com/Loki491/switch2-ethernet-offline/releases/tag/v2"]
cover: "images/covers/news/switch2-ethernet-offline.svg"
coverAlt: "Switch 2 Offline Ethernet — Rete locale via cavo"
---

Può una Switch 2 mostrare il test di connessione riuscito pur essendo offline? È proprio il comportamento descritto da Loki491 per **Switch 2 Offline Ethernet**, arrivato alla versione v2 il 18 dicembre.

Il programma per Windows risponde al test direttamente sul PC. La console e il computer possono così comunicare sul cavo dedicato. Il programma cerca configurazioni che potrebbero inoltrare il traffico fuori dalla rete locale e ripete il controllo ogni dieci secondi.

La distinzione conta per chi usa strumenti di trasferimento in LAN. La spunta sul test della console dice che ha ricevuto una risposta. Da sola non dimostra che Internet sia irraggiungibile. Non ci sono garanzie contro ban o aggiornamenti, né test indipendenti su uno specifico firmware.
