---
slug: "switch2-wake-ha"
title: "Switch 2 Wake: il pulsante di risveglio entra in Home Assistant"
description: "Il progetto di ScDor integra il risveglio Bluetooth in Home Assistant Core senza hardware aggiuntivo sul Raspberry Pi 5. Nuova integrazione ancora da provare fisicamente."
date: "2027-01-02"
category: pc-accessori
projects: ["switch2-wake-ha"]
sources: ["https://github.com/ScDor/switch2-wake-ha","https://github.com/ScDor/switch2-wake-ha/blob/main/TESTING.md","https://github.com/ScDor/switch2-wake-ha/commit/fc19cfe144c9dc446a1e0fd4c906d7f4edfc3013","https://github.com/ScDor/switch2-wake-ha/commit/453eb9107a1ec81dd0837e11fb9d4db994685259"]
cover: "images/covers/news/switch2-wake-ha.svg"
coverAlt: "Switch 2 Wake — Un pulsante in Home Assistant"
---

**Switch 2 Wake for Home Assistant** di ScDor è un'integrazione non ufficiale per risvegliare la console dalla modalità riposo tramite un pulsante nel sistema domotico Home Assistant. Non serve modificare la Switch 2 o installare kaiHEN.

Il 2 gennaio sono comparsi nei sorgenti due pulsanti integrati nella pagina del dispositivo: uno per apprendere il segnale di risveglio del Joy-Con 2 destro già associato alla console e uno per risvegliarla. Il Raspberry Pi 5 su cui gira Home Assistant trasmette il segnale con il Bluetooth integrato. Non è necessario un ESP32 o un servizio MQTT separato nella configurazione documentata.

La versione precedente 0.1.0 è stata provata dall'autore con una console nel dock; in una seconda prova si è accesa anche la TV tramite HDMI-CEC, la funzione che permette a dispositivi HDMI di scambiarsi comandi. La nuova integrazione è disponibile nei sorgenti ma deve ancora superare il collaudo fisico. Non accende una console completamente spenta.

## Approfondimento tecnico

L'integrazione opera direttamente in Home Assistant Core, utilizza le autorizzazioni Bluetooth esistenti e la libreria D-Bus per comunicare con BlueZ, lo stack Bluetooth di Linux. Memorizza localmente il segnale appreso e rifiuta il risveglio in presenza di una connessione o pubblicità Bluetooth attiva sull'adattatore selezionato. La scansione può essere sospesa per circa otto secondi.

Il file TESTING.md documenta 18 test automatici della 0.1.0 su Python 3.12–3.14, il controllo della configurazione e il risveglio dichiarato su Raspberry Pi 5 con Home Assistant OS 18.5 e Core 2026.12.3. I test software usano dati sintetici e una radio simulata; la risposta del controller Bluetooth non dimostra da sola che la console si sia risvegliata. La nuova integrazione richiede una verifica dei due pulsanti, della ripresa della scansione e del risveglio effettivo. Il firmware della console non è specificato; la nuova release non è stata verificata. Il Marketplace è previsto dopo una release dedicata.

[Repository e sorgenti](https://github.com/ScDor/switch2-wake-ha) · [Documentazione delle prove](https://github.com/ScDor/switch2-wake-ha/blob/main/TESTING.md) · [Modifiche del 2 gennaio](https://github.com/ScDor/switch2-wake-ha/commit/fc19cfe144c9dc446a1e0fd4c906d7f4edfc3013) · [Integrazione](https://github.com/ScDor/switch2-wake-ha/commit/453eb9107a1ec81dd0837e11fb9d4db994685259)
