---
slug: "kaihen-ftpd-plugin"
title: "kaiHEN FTPD: FTP fino a 113 MB/s dichiarati"
description: "Il plugin FTP per la microSD gestisce fino a quattro client simultanei e trasferimenti riprendibili."
date: "2026-12-13"
category: homebrew
featured: false
projects: ["kaihen-ftpd-plugin"]
sources: ["https://github.com/NerdsMcGee/kaihen-ftpd-plugin","https://github.com/NerdsMcGee/kaihen-ftpd-plugin/releases/tag/v1.1.1"]
cover: "images/covers/news/kaihen-ftpd-plugin.svg"
coverAlt: "kaiHEN FTPD: FTP fino a 113 MB/s dichiarati"
---

Il plugin FTP per la microSD gestisce fino a quattro client simultanei e trasferimenti riprendibili. Il README documenta la versione 1.1.1: trasferimenti in pipeline e risposte di controllo più rapide. L'autore misura circa 33 MB/s in upload e 36 MB/s in download via Wi-Fi, 107,8 e 113 MB/s via cavo. Non sono benchmark indipendenti.

## Requisiti

kaiHEN funzionante; build documentata con libkaihen 20261201.1-1.

## Limiti

Nessuna autenticazione: usare esclusivamente una rete fidata, senza esposizione Internet. Binari e data release non verificati; firmware numerico non indicato.

## Fonti

- [Repository e sorgenti](https://github.com/NerdsMcGee/kaihen-ftpd-plugin)

## Aggiornamento del 13 dicembre 2026 — FTPD 1.1.1

La release elimina un ritardo nelle risposte del canale di controllo FTP usando TCP_NODELAY. L'autore riporta circa 2 ms per elenco cartelle su rete cablata, contro circa 50 ms su Wi-Fi nella versione precedente: condizioni differenti, non un confronto controllato. Il server non autentica gli utenti: usarlo solo su reti fidate.

[Release ufficiale](https://github.com/NerdsMcGee/kaihen-ftpd-plugin/releases/tag/v1.1.1).
