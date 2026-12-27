---
slug: "sshd-switch2"
title: "sshd 1.0.1 velocizza le copie dalla microSD di Switch 2 al PC"
description: "Con sshd la console diventa un server per trasferire file sulla rete locale. La versione 1.0.1 del 27 dicembre corregge le pause che rallentavano la copia dalla microSD al computer."
date: "2026-12-27"
category: homebrew
projects: ["sshd-switch2"]
sources: ["https://github.com/shubshub/sshd-switch2","https://github.com/shubshub/sshd-switch2/releases/tag/v1.0.1"]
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
