---
slug: "hermit-macos"
title: "Hermit: giochi Switch e Switch 2 nativi su Mac"
description: "Il progetto precedentemente chiamato switch2mac punta alla compilazione locale su Apple Silicon."
date: "2026-12-10"
category: porting
featured: false
projects: ["hermit"]
sources: ["https://github.com/azmasm/hermit/releases/tag/v0.5.1","https://github.com/azmasm/hermit"]
cover: "images/covers/news/hermit-macos.svg"
coverAlt: "Hermit — 0.5.1"
---

Hermit, precedentemente chiamato switch2mac, è un progetto per trasformare i propri dump in applicazioni macOS. Il codice ARM viene eseguito su Apple Silicon, mentre il runtime gestisce i servizi della console e traduce la grafica verso Metal.

L'interfaccia organizza la libreria e propone build diverse in base al Mac. La release 0.5.1 del 29 novembre migliora l'aggiornamento degli strumenti, chiarisce gli errori di installazione e permette di conservare i file intermedi di compilazione.

I fork switch2mac individuati rimandano allo stesso filone; non rappresentano automaticamente progetti indipendenti. La compatibilità varia per gioco e hardware e non è stata verificata indipendentemente. L'installer non dispone della firma Developer ID; verificare provenienza e integrità. Sono necessari dump propri e spazio disco consistente.
