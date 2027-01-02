---
slug: "sys-botbase-usb"
title: "sys-botbase USB 2.6.11: la Switch 2 si controlla dal PC via cavo"
description: "La prima release del plugin consente comandi del controller, touch e screenshot via USB, con limiti di accesso alla memoria."
date: "2027-01-02"
category: homebrew
featured: false
projects: ["sys-botbase-usb"]
sources: ["https://github.com/masagrator/sys-botbase-usb","https://github.com/masagrator/sys-botbase-usb/releases/tag/2.6.11"]
cover: "images/covers/news/sys-botbase-usb.svg"
coverAlt: "sys-botbase USB — Automazione e controllo via USB"
---

**sys-botbase USB** è un plugin, cioè un componente aggiuntivo dell'ambiente homebrew kaiHEN, che permette a un computer di inviare comandi alla Switch 2 tramite un cavo USB dati. È pensato soprattutto per sviluppatori e automazione: simula pulsanti, movimenti del controller e tocchi sullo schermo e può acquisire immagini dello schermo.

La prima release 2.6.11 è stata pubblicata il 2 gennaio alle 11:37 italiane; il pacchetto ZIP è presente nella pagina originale. Serve kaiHEN 1.0.0 o successivo già funzionante e un client Python sul PC. Non è un nuovo metodo per modificare la console e non risulta dichiarato un firmware numerico specifico.

## Approfondimento tecnico

Il plugin deriva da sys-botbase e usa il servizio USB usb:ds invece della rete. Il client può esporre un server locale che conserva il protocollo dei programmi compatibili con sys-botbase. Il servizio non può essere utilizzato contemporaneamente ad altri programmi che occupano la stessa connessione USB.

Su Switch 2 l'accesso alla memoria è limitato: kaiHEN non consente al plugin di accedere all'heap del gioco, quindi i comandi relativi all'heap, alle catene di puntatori e al congelamento dei valori non sono disponibili. Gli screenshot passano dalla funzione Capture del sistema: possono mostrare la notifica di acquisizione, restare nell'album se la cancellazione non riesce ed essere impediti dal gioco. Il progetto può essere compilato anche per Switch 1, ma l'autore non ha provato tale variante. Non abbiamo effettuato test indipendenti; l'automazione e le scritture in memoria possono comportare rischi per dati e account.

[Repository](https://github.com/masagrator/sys-botbase-usb) · [Release 2.6.11](https://github.com/masagrator/sys-botbase-usb/releases/tag/2.6.11)
