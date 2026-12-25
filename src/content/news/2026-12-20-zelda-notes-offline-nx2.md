---
slug: "zelda-notes-offline-nx2"
title: "Zelda Notes Offline porta la mappa di Ocarina of Time sul telefono"
description: "Un server locale mostra sul telefono posizione, percorso e oggetti raccolti in Ocarina of Time per Switch 2."
date: "2026-12-20"
category: modding
projects: ["zelda-notes-offline-nx2"]
sources: ["https://github.com/xiangpenpendexiaoye/zelda-notes-offline-nx2", "https://github.com/xiangpenpendexiaoye/zelda-notes-offline-nx2/commit/19851885a654c0853077b9610caf701e1f5a2079", "https://github.com/xbcyl813/openwrt-nx2-zeldanotes", "https://github.com/xbcyl813/openwrt-nx2-zeldanotes/commit/649f3169f93d5c6ada9783ae7ef6419414e294ad", "https://github.com/xiangpenpendexiaoye/zelda-notes-offline-nx2/commit/9f9a2f711f257afa3b992090ee01684c533b56cf", "https://github.com/xbcyl813/openwrt-nx2-zeldanotes/commit/7ecb719485a841694092b3e68e363f2e5bfb6cd9", "https://github.com/xbcyl813/openwrt-nx2-zeldanotes/commit/cfbd865dc24ca651dcb5bef2167a4f41409ed269", "https://github.com/xbcyl813/openwrt-nx2-zeldanotes/commit/02e9f89006d5d9088aaf9c12d639b455246c63aa"]
cover: "images/covers/news/zelda-notes-offline-nx2.svg"
coverAlt: "Zelda Notes Offline — La mappa sul telefono"
---

La mappa segue Link mentre esplori. Quando il piano e l’area coincidono con quelli visualizzati sul telefono, una freccia indica la posizione e una traccia mostra il percorso già fatto. I dati della partita rimangono sul computer che ospita il servizio.

## A caccia di collezionabili

L’atlante descritto dall’autore comprende **60 mappe e 184 collezionabili**. Puoi filtrare gli oggetti per categoria e per età di Link, nascondere quelli già trovati e segnare a mano i ritrovamenti. Il sistema prova anche a riconoscere automaticamente alcune raccolte, tra cui i frammenti di cuore.

Il riconoscimento automatico degli oggetti è sperimentale. Anche i nomi di alcuni nemici possono essere imprecisi. La documentazione del 20 dicembre segnala ancora lacune nella lettura dei dati.

## Cosa serve

Ocarina of Time per Switch 2, PC e telefono sulla rete locale. Firmware preciso non indicato. Il progetto è indipendente da Nintendo e richiede un server locale. L’interfaccia è disponibile in inglese e cinese.

[Documentazione del progetto](https://github.com/xiangpenpendexiaoye/zelda-notes-offline-nx2) · [Limiti dichiarati](https://github.com/xiangpenpendexiaoye/zelda-notes-offline-nx2/commit/19851885a654c0853077b9610caf701e1f5a2079)

## Aggiornamento del 24 dicembre 2026 — Il server locale arriva sui router OpenWrt

Il port di xbcyl813 sposta sul router il servizio che gestisce i dati di Zelda Notes. In questo modo un computer dedicato non deve restare acceso durante la partita. Il progetto richiede Python e SQLite sul router e la versione modificata 1.1.1 di Ocarina of Time. Gli ultimi interventi riguardano la compilazione automatica. La disponibilità di pacchetti funzionanti resta da confermare.

[Fonte 1](https://github.com/xbcyl813/openwrt-nx2-zeldanotes) · [Fonte 2](https://github.com/xbcyl813/openwrt-nx2-zeldanotes/commit/649f3169f93d5c6ada9783ae7ef6419414e294ad)

## Aggiornamento del 24 dicembre 2026 — Con la 2.1.0 il server può girare sul telefono

L’app Android scritta in Kotlin ospita il servizio direttamente sul telefono. A differenza della pagina web consultabile dal cellulare, questa modalità permette di lasciare spento il PC. Richiede però un dispositivo Android con privilegi di root. Restano necessari il gioco modificato nella versione 1.1.1 e un ambiente compatibile sulla console. La variante per router OpenWrt è un progetto separato.

[Fonte 1](https://github.com/xiangpenpendexiaoye/zelda-notes-offline-nx2/commit/9f9a2f711f257afa3b992090ee01684c533b56cf)

## Aggiornamento del 25 dicembre 2026 — Il ramo per router aggiorna i controlli di configurazione

Il progetto per OpenWrt documenta un controllo sui servizi di rete prima di attivare il plugin. Il 25 dicembre sono arrivate anche correzioni alla lettura delle intestazioni HTTP e al tracciamento delle connessioni. Questi cambiamenti riguardano il server sul router, separato dalla versione Android.

[Fonte 1](https://github.com/xbcyl813/openwrt-nx2-zeldanotes/commit/7ecb719485a841694092b3e68e363f2e5bfb6cd9) · [Fonte 2](https://github.com/xbcyl813/openwrt-nx2-zeldanotes/commit/cfbd865dc24ca651dcb5bef2167a4f41409ed269) · [Fonte 3](https://github.com/xbcyl813/openwrt-nx2-zeldanotes/commit/02e9f89006d5d9088aaf9c12d639b455246c63aa)
