---
slug: "slay-the-spire-memkeeper"
title: "Slay the Spire 2 diventa più fluido e Memkeeper aiuta a capire i crash"
description: "Il porting Godot/.NET riduce le pause e nasce un plugin diagnostico riutilizzabile dagli sviluppatori homebrew."
date: "2026-12-01"
category: porting
featured: false
projects: ["slay-the-spire-2", "memkeeper"]
sources: ["https://github.com/asuasu/ounce-the-spire-2/releases/tag/0.0.2","https://github.com/asuasu/kaihen-memkeeper","https://github.com/asuasu/kaihen-memkeeper/releases/tag/0.0.1","https://github.com/asuasu/ounce-the-spire-2/releases/tag/0.0.3","https://github.com/asuasu/ounce-the-spire-2/commit/0c443272c02d93d9404234b0a1f7317433ad01d3","https://github.com/asuasu/ounce-the-spire-2/commit/539bb9fa3457e15329a46026327ebf6d599ed60a"]
---

Il porting nativo di Slay the Spire 2 continua a migliorare. La versione 0.0.2, pubblicata il 30 novembre, interviene sui blocchi durante i combattimenti e sulle pause del runtime .NET.

## 🃏 Meno attese, più partite

Il changelog descrive la precompilazione di percorsi JIT comuni, la correzione di crash dovuti al riutilizzo della memoria e una riduzione di circa il 75% del tempo dedicato alla garbage collection negli interventi misurati. Non significa che il gioco sia complessivamente quattro volte più veloce.

Rimane necessario disporre dei file della specifica versione Steam macOS supportata. Multiplayer, servizi online, integrazione Steam e mod non sono disponibili.

## 🔬 Memkeeper: conservare le tracce di un crash

Dallo stesso autore arriva un nuovo plugin kaiHEN, Memkeeper, con una prima release pubblica del 30 novembre. Permette a un'applicazione predisposta di registrare informazioni diagnostiche in memoria condivisa, che il plugin conserva e salva sulla microSD se il programma termina senza rilasciarle.

Non è un sistema di recupero dei salvataggi e non risolve automaticamente i crash. È un aiuto per gli sviluppatori che vogliono capire cosa accade subito prima di un blocco, senza perdere le ultime tracce diagnostiche. Slay the Spire 2 è già predisposto per utilizzarlo facoltativamente.

## Aggiornamento del 13 dicembre 2026 — versione 0.0.3

La release corregge il crash al primo salvataggio della sessione e la gestione dei popup tutorial. Le sfide giornaliere usano la data della console e una classifica locale; le classifiche online restano indisponibili. Il port richiede ancora i file originali della versione Steam macOS supportata.

[Release 0.0.3](https://github.com/asuasu/ounce-the-spire-2/releases/tag/0.0.3).

## Aggiornamento del 15 dicembre 2026 — sfide giornaliere offline

Due commit del 13 dicembre correggono la gestione dei comandi nelle finestre del tutorial e consentono di avviare le sfide giornaliere senza connessione. La data viene ricavata dall'orologio della console e i punteggi restano nella classifica locale. L'avvio anticipato del pool di thread durante il caricamento mira inoltre a ridurre i crash al primo salvataggio: la causa sottostante non è ancora risolta. L'autore riferisce test su console per le sfide giornaliere e la chiusura del tutorial. Si tratta di aggiornamenti del codice, non di una nuova release verificata.
