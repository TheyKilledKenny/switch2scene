---
slug: "switch2-ble-con"
title: "Il PC si presenta a Switch 2 come un Pro Controller via Bluetooth"
description: "Con un adattatore USB, l’autore ha provato associazione, risveglio della console e invio dei comandi da Windows."
date: "2026-12-19"
category: pc-accessori
projects: ["switch2-ble-con"]
sources: ["https://github.com/dodgedoge-dev/switch2-ble-con"]
cover: "images/covers/news/switch2-ble-con.svg"
coverAlt: "switch2-ble-con — Un Pro Controller virtuale dal PC"
---

In genere si collega un pad della Switch al PC. **switch2-ble-con** percorre la strada inversa. Un programma Windows può inviare comandi a una Switch 2 che lo riconosce come un Pro Controller. Bastano un adattatore Bluetooth USB compatibile e il software del progetto, senza una scheda a microcontrollore dedicata.

## Quanto spesso arrivano i comandi

Con un TP-Link UB500, lo sviluppatore riferisce di aver associato e risvegliato una console reale. La connessione ha negoziato un intervallo di 5 millisecondi, ma nella prova di dieci secondi sono state misurate **62,4 notifiche al secondo**. L’intervallo di collegamento da solo non dà la frequenza effettiva degli input.

La libreria C e il servizio locale sono pensati soprattutto per chi sviluppa applicazioni. Mancano ancora i log completi di HD Rumble 2 e dei sensori di movimento. Il firmware non è indicato e non risultano release GitHub pubblicate.
