---
slug: "switch2wake-esp32-home-assistant"
title: "Switch2Wake: risvegliare Switch 2 con ESP32 e Home Assistant"
description: "Un accessorio open source simula un controller per riattivare la console dallo standby e integrarla nella domotica."
date: "2026-12-06"
category: pc-accessori
featured: false
projects: ["switch2-wake"]
sources: ["https://github.com/Fruitsmart/switch2-wake","https://github.com/Fruitsmart/switch2-wake/releases/tag/v1.4.0"]
cover: "images/covers/news/switch2wake-esp32-home-assistant.svg"
coverAlt: "Switch2Wake — ESP32 e domotica"
---

Switch2Wake è un progetto open source di Fruitsmart che unisce console e domotica. La versione 1.4.0 è stata pubblicata il 30 novembre e offre un firmware per un piccolo dispositivo ESP32-S3 dedicato al risveglio della Switch 2.

## Come funziona

Il dispositivo si presenta alla console come un controller e invia il comando di risveglio dopo la configurazione iniziale. Si può attivare con un pulsante fisico, dall'interfaccia web, da Home Assistant oppure attraverso un assistente vocale integrato nella domotica. Dopo il risveglio si disconnette per non occupare inutilmente la posizione del controller.

## Integrazione con la casa

L'integrazione MQTT con Home Assistant può creare automaticamente pulsanti, sensori di stato e controlli del display. Lo schermo AMOLED può mostrare l'ora oppure valori della casa, come temperatura o energia, mentre il dispositivo è in attesa.

L'autore indica come hardware provato il LilyGO T-Display-S3 AMOLED da 1,91 pollici nella variante senza touch. Non tutte le schede ESP32 sono compatibili. Il progetto prevede alimentazione USB e Wi-Fi a 2,4 GHz.

## Limiti

Può risvegliare la console dallo standby, ma non accenderla da uno spegnimento completo. Non si tratta di un exploit, di una modifica al firmware Nintendo o di un homebrew kaiHEN: è un dispositivo esterno. Il comportamento descritto proviene dalla documentazione dell'autore e non da una nostra prova hardware.
