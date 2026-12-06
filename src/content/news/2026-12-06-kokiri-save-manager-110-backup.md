---
slug: "kokiri-save-manager-110-backup"
title: "Kokiri Save Manager 1.1: backup automatici e salvataggi tra emulatori e porting"
description: "Un'app desktop dedicata ai salvataggi di Ocarina of Time Remake aggiunge rilevamento dei cambiamenti e copie automatiche."
date: "2026-12-06"
category: pc-accessori
featured: false
projects: ["kokiri-save-manager"]
sources: ["https://github.com/xVotexX/Kokiri-Save-Manager/releases/tag/v1.0.0","https://github.com/xVotexX/Kokiri-Save-Manager/releases/tag/v1.1.0","https://github.com/xVotexX/Kokiri-Save-Manager"]
cover: "images/covers/news/kokiri-save-manager-110-backup.svg"
coverAlt: "Kokiri Save Manager — Backup e trasferimento salvataggi"
---

Kokiri Save Manager è un programma desktop di xVotexX pensato per chi utilizza più emulatori o ricompilazioni del remake di Ocarina of Time per Switch 2. La prima release risale al 2 dicembre; il 6 dicembre è arrivata la 1.1.0.

## Un gestore per più installazioni

Si possono registrare separatamente le cartelle dei salvataggi, confrontare gli slot e vedere informazioni come posizione, cuori e oggetti raccolti. Il programma permette di trasferire slot fra installazioni, esportare backup e ripristinarli.

L'autore descrive un sistema di copie preventive, checksum SHA-256 e rollback in caso di errore. I backup conservano i file originali e possono essere utilizzati anche senza l'applicazione. È comunque consigliabile mantenere una copia indipendente prima di trasferire progressi tra versioni diverse.

## Cosa aggiunge la 1.1

Il programma controlla le cartelle registrate e aggiorna le schede quando il gioco salva. Può inoltre creare automaticamente copie dei salvataggi manuali, automatici o di entrambi, a seconda delle impostazioni.

## Non è un homebrew della console

Le release includono build per Windows, Linux e macOS, con runtime .NET 10. L'app non gira direttamente su Switch 2, non estrae salvataggi dalla NAND e non è compatibile con il gioco originale per Nintendo 64. Serve disporre dei propri file di salvataggio nel formato previsto.

È un progetto indipendente, con codice sorgente e binari disponibili. Non risultano prove indipendenti su tutte le combinazioni di emulatori e ricompilazioni.
