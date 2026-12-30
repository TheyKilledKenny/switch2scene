---
slug: "savetinker"
title: "SaveTinker: editor di salvataggi con Lua anche su Switch 2"
description: "Editor modulari per gioco, backup, undo e revisione delle modifiche prima della scrittura."
date: "2026-12-11"
category: modding
featured: false
projects: ["savetinker"]
sources: ["https://github.com/mrissaoussama/SaveTinker","https://github.com/mrissaoussama/SaveTinker/releases/tag/v0.2.0","https://github.com/mrissaoussama/SaveTinker/releases/tag/v0.2.1","https://github.com/mrissaoussama/SaveTinker/releases/tag/v0.6.0","https://github.com/mrissaoussama/SaveTinker/commit/7618a4cb5f0290d2cd33accd40aff5d7399687ec"]
cover: "images/covers/news/savetinker.svg"
coverAlt: "SaveTinker — Editor Lua e backup"
---

SaveTinker è un editor multipiattaforma per Switch, Switch 2, 3DS e PC. Le release 0.2.0 e 0.2.1 del 5 dicembre includono un NRO dedicato a Switch 2. Gli editor Lua specifici per gioco si installano da repository oppure manualmente.

## Modifiche sotto controllo

L'app crea un backup prima della prima scrittura, permette di annullare e ripetere le modifiche, cercare dati e usare un editor esadecimale. Una schermata di revisione mostra le modifiche prima di salvarle. La 0.2.0 migliora controller, ordinamento e lettura dei nomi compressi su firmware 21; la 0.2.1 cambia il confezionamento Windows.

La presenza del binario Switch 2 non dimostra compatibilità con ogni firmware o gioco. Non risultano prove hardware indipendenti; mantenere backup separati e installare solo editor di provenienza affidabile.

[Release v0.2.1](https://github.com/mrissaoussama/SaveTinker/releases/tag/v0.2.1).

## Aggiornamento del 19 dicembre 2026

**SaveTinker 0.6.0**, pubblicato il 18 dicembre anche come NRO dedicato a Switch 2, corregge la perdita di pressioni sui tasti Indietro e Installa durante la revisione degli editor più pesanti. Le liste caricano le icone mentre scorri e il confronto tra dati originali e modificati evita calcoli ripetuti a ogni fotogramma. Gli editor Lua possono leggere porzioni di file di grandi dimensioni. Prima di scrivere modifiche conviene conservare un backup separato.

## Aggiornamento del 30 dicembre 2026 — SaveTinker 0.7.0 nei sorgenti

Il commit del 30 dicembre porta il numero di versione a 0.7.0. Il catalogo degli editor mostra anche quelli disponibili ma non installati, permette di ordinare per stato, nome o console e introduce un aggiornamento collettivo con riepilogo degli esiti. Gli aggiornamenti passano direttamente alla versione più recente; il programma elimina le copie obsolete dello stesso editor. Il changelog e il numero di versione sono verificati nei sorgenti, non la disponibilità di una nuova release binaria o il funzionamento su console.

[Fonte originale](https://github.com/mrissaoussama/SaveTinker/commit/7618a4cb5f0290d2cd33accd40aff5d7399687ec)
