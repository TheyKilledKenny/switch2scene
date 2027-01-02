---
slug: "vkd3d-proton-ounce"
title: "Direct3D 12 su Switch 2: due fork sperimentali traducono le API in Vulkan"
description: "Una libreria e un driver sperimentali mirano a rendere utilizzabili le API grafiche Direct3D 12 nelle applicazioni homebrew; non sono un loader di giochi PC."
date: "2027-01-02"
category: homebrew
featured: false
projects: ["vkd3d-proton-ounce"]
sources: ["https://github.com/theroxman/vkd3d-proton-ounce","https://github.com/theroxman/ouncevk-d3d12","https://github.com/theroxman/vkd3d-proton-ounce/commit/cd963b48be7547c3516a7b0c7a4fb57b488b5f72","https://github.com/theroxman/ouncevk-d3d12/commit/3e553c6a6c0fc72781a0c88933b43f6306000275"]
cover: "images/covers/news/vkd3d-proton-ounce.svg"
coverAlt: "vkd3d-proton-ounce / ouncevk-d3d12 — Direct3D 12 tramite Vulkan"
---

Due progetti sperimentali di theroxman puntano a rendere utilizzabile Direct3D 12, la tecnologia grafica di Microsoft usata da molti giochi e applicazioni PC, negli homebrew per Switch 2. **vkd3d-proton-ounce** traduce le richieste grafiche in Vulkan, mentre **ouncevk-d3d12** è il driver Vulkan modificato per offrire le funzionalità necessarie.

Il 2 gennaio sono state pubblicate modifiche ai sorgenti e alla documentazione. L'obiettivo è facilitare il lavoro di chi sviluppa o adatta software per la console: non significa che sia già possibile avviare un gioco Windows o che esista un nuovo emulatore PC. Sono fork non ufficiali dei progetti originali.

## Approfondimento tecnico

La libreria è progettata per il collegamento statico in un homebrew, senza Wine. Con VKD3D_OUNCE vengono adattati eventi, thread, file e allocazioni all'ambiente console; alcune funzioni di sistema e l'ingresso Vulkan devono essere forniti dal programma ospite. Il README attribuisce al driver il supporto ai livelli funzionali 12_0 e 12_1.

L'autore riferisce rispettivamente 570/594 e 582/604 passaggi riusciti in test della libreria eseguiti su Switch 2. Non sono percentuali di compatibilità con i giochi. Mancano file di build specifici per console e DXGI; alcune funzionalità grafiche avanzate non sono state provate con giochi. Non è disponibile una release verificata della libreria, il firmware numerico non è indicato e il README del driver non è stato recuperato per una verifica diretta dei limiti ulteriori.

[Repository e sorgenti](https://github.com/theroxman/vkd3d-proton-ounce) · [Driver sperimentale](https://github.com/theroxman/ouncevk-d3d12)
