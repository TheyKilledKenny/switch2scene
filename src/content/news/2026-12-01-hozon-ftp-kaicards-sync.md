---
slug: "hozon-ftp-kaicards-sync"
title: "Hozon aggiunge FTP, KaiCards sincronizza le flashcard e corregge una falla di sicurezza"
description: "Nuove funzioni per la gestione dei file e la sincronizzazione, con un aggiornamento di sicurezza importante per chi importa mazzi Anki."
date: "2026-12-01"
category: homebrew
featured: false
projects: ["hozon", "kaicards"]
sources: ["https://github.com/theOcarinaGuy/hozon-switch2/releases/tag/v0.2.3", "https://github.com/mizuiroame/kaicards/releases/tag/v1.1.0", "https://github.com/mizuiroame/kaicards/releases/tag/v1.2.1", "https://nvd.nist.gov/vuln/detail/CVE-2023-4863"]
---

Due applicazioni homebrew già conosciute hanno introdotto funzioni che vale la pena segnalare, anche se non riguardano direttamente l'avvio dei giochi.

## 📂 Hozon: trasferimenti FTP senza cambiare applicazione

La versione 0.2.3, pubblicata nella serata del 30 novembre, aggiunge un server FTP integrato. Oltre a sincronizzare i salvataggi, Hozon può trasferire e gestire file della microSD dalla rete locale senza aprire un secondo homebrew. Lo sviluppatore documenta un trasferimento di prova con verifica del file ricevuto.

Usate il server soltanto su una rete fidata e mantenete backup indipendenti dei salvataggi: FTP non cifra il traffico.

## 📚 KaiCards: sincronizzazione Anki e sicurezza

La serie 1.1 introduce la sincronizzazione con un server Anki personale su PC o NAS, non con AnkiWeb. È possibile studiare sulla console e continuare su altri dispositivi compatibili. La 1.2 amplia anche le statistiche.

La versione 1.2.1 corregge una vulnerabilità del decoder WebP dovuta a una vecchia libreria (CVE-2023-4863), rilevante quando si importano mazzi o si sincronizzano immagini provenienti da altri. Non risultano casi di sfruttamento contro KaiCards secondo l'autore. Chi usa l'app dovrebbe aggiornare alla versione corretta.
