---
slug: "sshd-switch2"
title: "sshd 1.0.1 velocizza le copie dalla microSD di Switch 2 al PC"
description: "Con sshd la console diventa un server per trasferire file sulla rete locale. La versione 1.0.1 del 27 dicembre corregge le pause che rallentavano la copia dalla microSD al computer."
date: "2026-12-27"
category: homebrew
projects: ["sshd-switch2"]
sources: ["https://github.com/shubshub/sshd-switch2","https://github.com/shubshub/sshd-switch2/releases/tag/v1.0.1","https://github.com/shubshub/sshd-switch2/commit/1f5c461d3ba0db5931c458f074774de5da6d1246","https://github.com/shubshub/sshd-switch2/releases/tag/v1.1.0"]
cover: "images/covers/news/sshd-switch2.svg"
coverAlt: "sshd per Switch 2 — File via SFTP"
---

Con sshd la console diventa un server per trasferire file sulla rete locale. La versione 1.0.1 del 27 dicembre corregge le pause che rallentavano la copia dalla microSD al computer.

## File via SFTP

Nel test Wi-Fi dello sviluppatore un file da 2 MB è passato dalla console al PC in 0,4 secondi contro i 12,5 precedenti. Con 256 MB la velocità dichiarata è di 11,5 MB/s. Il trasferimento nella direzione opposta resta invariato.

## Requisiti e limiti

Servono kaiHEN, il menu homebrew e un computer con OpenSSH. L’accesso usa chiavi SSH. Il progetto non indica un firmware minimo specifico.

Chi aggiorna dalla 1.0.0 deve conservare il proprio file authorized_keys. Quello vuoto incluso nell’archivio completo può sostituirlo e impedire l’accesso. I tempi dipendono anche dalla rete.

[Documentazione](https://github.com/shubshub/sshd-switch2) · [Versione 1.0.1](https://github.com/shubshub/sshd-switch2/releases/tag/v1.0.1)

## Aggiornamento del 30 dicembre 2026 — SSHFS e plugin in background

La release 1.1.0 del 29 dicembre (23:21 italiane) aggiunge un plugin in background da circa 5 MB, un controller virtuale via SSH, screenshot e video MJPEG senza audio nei giochi e negli homebrew. Lo sviluppatore indica 1080p e 14–24 fotogrammi al secondo; il menu HOME non è catturabile in video. SSHFS consente di montare la microSD come cartella remota: corrette creazione, modifica e sostituzione dei file. Date e permessi non vengono realmente salvati; i file aperti non possono essere sostituiti o eliminati. L'autore dichiara di avere provato le correzioni dei file sulla console usando l'app, ma non il nuovo plugin. Disponibili NRO, NSO e archivio completo; evitare di sovrascrivere authorized_keys in aggiornamento e non usare il controller virtuale nei giochi online. Nessun nuovo firmware compatibile dichiarato.

[Release 1.1.0](https://github.com/shubshub/sshd-switch2/releases/tag/v1.1.0) · [Modifiche nei sorgenti](https://github.com/shubshub/sshd-switch2/commit/1f5c461d3ba0db5931c458f074774de5da6d1246)
