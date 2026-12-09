---
slug: "switch2-rete-locale-gatedwifi-switchnest"
title: "Switch2GatedWifi e SwitchNest: gestire la console su una rete locale isolata"
description: "Due progetti, uno per Raspberry Pi e uno per Android, propongono connessioni locali per i trasferimenti homebrew."
date: "2026-12-09"
category: pc-accessori
featured: false
projects: ["switch2gatedwifi","switchnest-android"]
sources: ["https://github.com/trueicecold/Switch2GatedWifi","https://github.com/blueshockz47/SwitchNest-Android/releases/tag/v1.0.0-Beta-stable","https://github.com/blueshockz47/SwitchNest-Android"]
cover: "images/covers/news/switch2-rete-locale-gatedwifi-switchnest.svg"
coverAlt: "Switch 2 in rete locale — GatedWifi e SwitchNest"
---

Due progetti affrontano lo stesso problema: trasferire file fra PC o smartphone e console mantenendo separato il traffico locale da Internet.

## Raspberry Pi o Android

Switch2GatedWifi documenta un hotspot su Raspberry Pi OS con inoltro Internet bloccato e un servizio locale per il controllo di connettività. Il repository mette a disposizione i sorgenti, non una release binaria verificata.

SwitchNest Android, in prima beta pubblicata il 28 novembre, abbina un hotspot locale a un file manager FTP e a un catalogo homebrew. Richiede Android 10 o successivo e un server FTP compatibile sulla console. La coesistenza della rete locale con la connessione Internet dello smartphone dipende dal dispositivo.

## Limiti da tenere presenti

Un progetto che dichiara di isolare una rete non certifica l'isolamento effettivo in ogni configurazione. Prima dell'uso occorre verificare la propria rete; FTP non cifra il traffico e va limitato a dispositivi fidati. Nessuno dei due strumenti è un nuovo jailbreak o garantisce protezione da ban o aggiornamenti. Fonti: [GatedWifi](https://github.com/trueicecold/Switch2GatedWifi) e [SwitchNest beta](https://github.com/blueshockz47/SwitchNest-Android/releases/tag/v1.0.0-Beta-stable).
