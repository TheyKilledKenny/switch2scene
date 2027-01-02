---
slug: "ounce-control-mac"
title: "OunceControl USB: controllare Switch 2 da un Mac senza Wi-Fi"
description: "Due controller virtuali, comandi da Mac e automazioni via cavo USB-C. È un progetto distinto da quello di rushinzz."
date: "2027-01-02"
category: pc-accessori
featured: false
projects: ["ounce-control-mac"]
sources: ["https://github.com/345688646789-ui/ounce-control/releases/tag/v1.0.0","https://github.com/345688646789-ui/ounce-control/blob/02709dfa89fa42cbb05b5e42839f5cebb1a6a935/README.md"]
cover: "images/covers/news/ounce-control-mac.svg"
coverAlt: "OunceControl USB per Mac — Due controller virtuali via USB"
---

OunceControl USB è un programma per controllare una Switch 2 da un Mac collegato con un cavo USB-C, senza usare Wi-Fi o Internet sulla console. La prima versione pubblica, 1.0.0, è uscita il 2 gennaio alle 17:42 italiane. Può simulare due controller indipendenti, utile per provare le applicazioni e ripetere sequenze di comandi da computer.

Il progetto di CATLANTERN è distinto dall'omonimo OunceControl di rushinzz, dedicato ai controller di terze parti. Serve una Switch 2 già abilitata alle app non ufficiali con kaiHEN 1.0.0 e firmware 23.0.1, oltre a un Mac Apple Silicon con macOS 12 o successivo e le dipendenze USB indicate dall'autore. Non è un sistema di streaming: le immagini dello schermo vengono acquisite lentamente.

## Approfondimento tecnico

Un plugin sulla console crea due Pro Controller virtuali mediante hid:dbg e comunica tramite usb:ds con il client Mac. Il servizio HTTP è vincolato all'interfaccia locale del computer; può inviare tasti, combinazioni e valori degli stick. Il codice tenta di recuperare i dispositivi virtuali dopo errori o sospensione. Per gli screenshot usa come alternativa il sistema di cattura e l'album sulla microSD, circa un'immagine al secondo secondo la documentazione; il file generato dall'app viene eliminato dopo la lettura. Il trasferimento dei file e il controllo simultanei richiedono una build Composite USB compatibile di OunceVault, non inclusa.

La release elenca NRO, NSO e due ZIP, incluso quello Mac ARM64. L'app Mac non è notarizzata da Apple; verificare la provenienza prima di eseguirla. Nessuna prova indipendente del pacchetto o compatibilità con altri firmware accertata.

[Release originale](https://github.com/345688646789-ui/ounce-control/releases/tag/v1.0.0) · [Documentazione originale](https://github.com/345688646789-ui/ounce-control/blob/02709dfa89fa42cbb05b5e42839f5cebb1a6a935/README.md)
