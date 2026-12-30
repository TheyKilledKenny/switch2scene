---
slug: "wondershot"
title: "Wondershot si aggiorna dal divano con DualSense e controller Xbox"
description: "Il programma che prepara Super Mario Bros. Wonder per PC ora si controlla anche con il pad. La nuova alpha riguarda Windows e Linux."
date: "2026-12-20"
category: porting
projects: ["wondershot"]
sources: ["https://github.com/Kendoismebutmaybenot/wondershot","https://github.com/Kendoismebutmaybenot/wondershot/releases/tag/v0.1.4-alpha.5","https://recomplauncher.com/game/wondershot","https://github.com/Kendoismebutmaybenot/wondershot/commit/f6e8a052199c3b1d226ff6d1cc0011ce69ff6f99","https://github.com/Kendoismebutmaybenot/wondershot/releases/tag/v0.7.1","https://github.com/Kendoismebutmaybenot/wondershot/commit/37d871e5e5da7e717ae12bf367baf5138f54b063"]
cover: "images/covers/news/wondershot.svg"
coverAlt: "Wondershot — Super Mario Bros. Wonder su PC"
---

Con la **0.1.4-alpha.5** del 20 dicembre puoi scorrere i menu del Builder con la croce direzionale o la levetta sinistra. Quando chiudi una finestra, la selezione torna sul pulsante da cui eri partito. Su Windows e Linux sono supportati sia DualSense sia i controller Xbox.

Se sono disponibili nuove versioni del programma e del gioco ricompilato, un solo comando aggiorna entrambi. Chi ha già una partita in corso può lasciare intatta la propria installazione perché questa build cambia soltanto il Builder.

## Requisiti e limiti

PC con Vulkan e dati della propria copia di Super Mario Bros. Wonder per Switch 2.

La versione Windows è in alpha. Il supporto Linux e le partite online sono sperimentali.

[Documentazione del progetto](https://github.com/Kendoismebutmaybenot/wondershot) · [Note della versione alpha](https://github.com/Kendoismebutmaybenot/wondershot/releases/tag/v0.1.4-alpha.5)

## Aggiornamento del 22 dicembre 2026 — Il Builder pulisce i download dopo gli aggiornamenti

Dalla versione 0.1.4-alpha.5 alcune cartelle di aggiornamento potevano restare sul disco anche a operazione completata. Il 22 dicembre è stata inserita nei sorgenti una correzione per eliminare i file temporanei residui. La modifica riguarda lo spazio occupato sul PC e lascia invariata la grafica del gioco.

[Fonte originale](https://github.com/Kendoismebutmaybenot/wondershot/commit/f6e8a052199c3b1d226ff6d1cc0011ce69ff6f99)

## Aggiornamento del 30 dicembre 2026 — 48 obiettivi e modalità assistita

La release 0.7.1 del 30 dicembre, alle 13:06 UTC, corregge la navigazione verso la modalità assistita dalla mappa. Integra anche le novità della 0.7.0: 48 obiettivi dedicati, consultabili nei menu del gioco, con progressi distinti per utente e segnalazione degli obiettivi ottenuti con mod che cambiano il gameplay. Le modifiche puramente grafiche non li rendono Casual. L'autore dichiara test su Windows con cooperativa simulata; restano da provare una stanza online reale e l'integrazione con RecompLauncher. Pacchetti per Windows e Linux e checksum sono elencati nella release. Occorre ricostruire il gioco con il Builder aggiornato; secondo le note salvataggi e impostazioni vengono conservati.

[Release 0.7.1](https://github.com/Kendoismebutmaybenot/wondershot/releases/tag/v0.7.1)
