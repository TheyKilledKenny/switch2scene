---
slug: "s2-loader-eden-native"
title: "S2 Loader: un nuovo game loader con due motori grafici"
description: "Il progetto di flex36ty combina l'esecuzione nativa del codice ARM64 con backend Eden e Native selezionabili per gioco."
date: "2026-12-02"
category: loaders
featured: false
projects: ["s2-loader"]
sources: ["https://github.com/flex36ty/S2-Loader","https://github.com/flex36ty/S2-Loader/releases/tag/v0.1","https://github.com/Olmectron/nx2-relink"]
---

Il 2 dicembre è arrivato S2 Loader 0.1, un progetto sperimentale derivato da nx2-relink. Il primo file NRO è già disponibile nella release pubblica.

## 🎮 Due strade per la grafica

Il codice del gioco viene eseguito direttamente sulla CPU ARM64 della console. Questo non significa che l'intero ambiente della console sia riprodotto automaticamente: memoria, servizi e grafica richiedono comunque uno strato di compatibilità.

S2 Loader propone due backend selezionabili per ogni gioco: Eden, basato sul motore grafico di eden-nx2, e Native, un'implementazione alternativa dell'interfaccia grafica della console attraverso OpenGL o Vulkan.

Il launcher documenta supporto ai formati NUP, NSP e XCI, integrazione con Game Vault, impostazioni, salvataggi e log separati per ciascun titolo. È destinato esclusivamente alle copie dei propri giochi.

## Quanto funziona?

L'autore riporta prove con titoli come Mario Kart World, Zelda: Tears of the Kingdom, Metroid Dread, Hades II e Pokémon Legends: Z-A. Sono risultati parziali: i giochi presentano ancora crash, difetti grafici o prestazioni insufficienti. Non tutti arrivano allo stesso punto e la compatibilità può cambiare tra build.

La particolarità del progetto è l'approccio grafico alternativo. È ancora troppo presto per considerarlo un sostituto universale dei loader esistenti.
