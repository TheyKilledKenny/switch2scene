---
slug: "ns2xzilla-102-usbdirect"
title: "NS2xZilla 1.0.2: file manager con USBDirect e una nuova interfaccia"
description: "La nuova release aggiunge il trasferimento USB verso Windows, progressi in tempo reale e interfaccia Liquid Glass."
date: "2026-12-06"
category: homebrew
featured: false
projects: ["ns2xzilla"]
sources: ["https://github.com/blueshockz47/NS2xZilla/releases/tag/v1.0.2-Stable","https://github.com/blueshockz47/NS2xZilla","https://github.com/blueshockz47/NS2xZilla/releases/tag/v1.0.3-RC1","https://github.com/blueshockz47/NS2xZilla/releases/tag/v1.0.5"]
cover: "images/covers/news/ns2xzilla-102-usbdirect.svg"
coverAlt: "NS2xZilla — File manager e USBDirect"
---

Il 6 dicembre blueshockz47 ha rilasciato NS2xZilla 1.0.2-Stable, un aggiornamento del file manager per Switch 2 con server FTP integrato.

La novità principale è USBDirect: permette di trasferire file fra un PC Windows fidato e la microSD della console tramite la porta USB-C inferiore. L'interfaccia mostra, quando disponibili, nome del file, avanzamento, velocità e tempo residuo. La modalità è disattivata per impostazione iniziale e prevede una procedura di disconnessione sicura.

Il redesign Liquid Glass introduce caratteri più leggibili, finestre aggiornate e viste a griglia e lista più ordinate. Il server FTP rimane disponibile, ma deve essere fermato prima di abilitare USBDirect.

USBDirect richiede un cavo dati compatibile e non è una funzione di avvio dei giochi direttamente dal PC. Il supporto SuperSpeed dipende anche dalla porta e dal cavo; non sono disponibili misure indipendenti nella release. FTP non è cifrato: utilizzarlo soltanto su reti locali fidate, così come USBDirect con computer affidabili.

## Aggiornamento del 9 dicembre — USBDirect 1.0.3 RC1

La [release candidate del 7 dicembre](https://github.com/blueshockz47/NS2xZilla/releases/tag/v1.0.3-RC1) migliora i trasferimenti oltre 4 GiB su Windows e Linux, calcola l'avanzamento sulle scritture effettive e verifica che il file sia stato salvato integralmente prima di indicare il completamento. È possibile annullare il trasferimento dalla console; l'autore dichiara pulizia e riconnessione automatiche. FTP e file manager restano invariati. La 1.0.2 resta la release stabile; non abbiamo verificato indipendentemente l'affidabilità della RC.

## Aggiornamento del 18 dicembre 2026

La versione 1.0.5 SMB5, indicata nel README del ramo master, aggiunge accesso a storage di rete SMB accanto a USBDirect e FTP. Gli asset sono elencati dall'autore, non scaricati né verificati indipendentemente.

[Fonte](https://github.com/blueshockz47/NS2xZilla/releases/tag/v1.0.5).
