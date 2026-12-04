---
slug: "retroarch-sw2ps2-dolphin-ppsspp"
title: "Emulazione su Switch 2: RetroArch 0.5.4 e SW2PS2 1.8.0"
description: "Aggiornamenti PS1, DS e PS2, più i porting Dolphin e PPSSPP già disponibili."
date: "2026-12-04"
category: emulatori
featured: true
projects: ["sw2ps2","retroarch-s2","dolphin-nx2","ppsspp-nx2","ppsspp-nx"]
sources: ["https://github.com/Rodpad/SW2PS2/releases/tag/v1.8.0","https://github.com/NerdsMcGee/retroarch-s2/releases/tag/switch2-v0.5.4","https://github.com/NerdsMcGee/retroarch-s2/releases/tag/switch2-v0.5.2","https://github.com/MegaCadeDev/dolphin-nx2/releases/tag/v1.0.0","https://github.com/XITRIX/ppsspp-nx2/releases/tag/v0.1.0","https://github.com/NaGaa95/ppsspp-nx/releases/tag/1.1.2"]
---

SW2PS2 1.8.0 del 3 dicembre introduce filtro Sharp 2D per testi e HUD, supersampling 3x/4x, quick resume e gestione dei save state; ora usa esclusivamente Vulkan.

RetroArch Switch 2 ha pubblicato tre release il 4 dicembre: 0.5.2 include una prima anteprima melonDS, 0.5.3 corregge il blocco durante il secondo avvio di un gioco DS, 0.5.4 corregge un problema del lettore CD emulato di PCSX ReARMed. La compatibilità DS rimane molto preliminare: il test citato riguarda Mario Kart DS.

## Altri emulatori disponibili

Dolphin-NX2 1.0.0, del 15 novembre, è una build di test con Vulkan e JIT. Per PSP esistono due porting distinti: PPSSPP-NX2 0.1.0 di XITRIX (19 novembre, GameShare sperimentale) e PPSSPP-nx 1.1.2 di NaGaa95 (20 novembre, backend grafici alternativi e generazione di frame a 120 Hz dichiarata). Non bisogna confondere quest'ultima con 120 FPS nativi garantiti.
