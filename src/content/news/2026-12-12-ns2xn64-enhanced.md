---
slug: "ns2xn64-enhanced"
title: "NS2xN64-Enhanced 1.0.0: due core N64 e giochi da NAS"
description: "Emulatore nativo con rendering fino a 1440×1080, salvataggi rapidi e multiplayer locale."
date: "2026-12-12"
category: emulatori
featured: false
projects: ["ns2xn64-enhanced"]
sources: ["https://github.com/blueshockz47/NS2xN64-Enhanced","https://github.com/blueshockz47/NS2xN64-Enhanced/releases/tag/v1.0.0-Stable","https://github.com/blueshockz47/NS2xN64-Enhanced/blob/main/VERIFICATION.md","https://github.com/yyoossk/kaihen-installer/releases/tag/20261212-1202"]
cover: "images/covers/news/ns2xn64-enhanced.svg"
coverAlt: "NS2xN64-Enhanced — Due core N64"
---

Il Nintendo 64 trova un nuovo emulatore nativo per Switch 2: NS2xN64-Enhanced v1.0.0-Stable, pubblicato l'11 dicembre, combina ParaLLEl-N64 con Glide64 e Mupen64Plus-Next con GLideN64.

## Grafica, audio e salvataggi

Entrambi i core offrono cinque risoluzioni interne fino a 1440×1080, senza cambiare la risoluzione di uscita della console. Sono disponibili ricampionamento audio cubico, quattro temi grafici, dieci slot di salvataggio rapido per gioco e core e multiplayer locale con due Joy-Con nei titoli compatibili. Il JIT ARM64 viene utilizzato quando supportato, altrimenti resta disponibile l'interprete.

## Giochi dalla rete locale

Il supporto SMB2/3 autenticato permette di caricare i propri dump da un NAS in RAM oppure copiarli sulla microSD. I salvataggi rimangono sulla scheda. Serve un ambiente kaiHEN funzionante; non viene introdotto alcun nuovo exploit o supporto firmware.

## Disponibilità e limiti

Il pacchetto installabile è pubblicato insieme ai sorgenti. L'autore riporta compilazione e test automatici riusciti, ma la documentazione richiede ancora una verifica finale del kit su console fisica, compresi NAS e multiplayer. Le prestazioni dipendono dal gioco: nessuna garanzia universale di 60 FPS. Il kaiHEN Installer 20261212-1202 aggiunge l'emulatore al catalogo stock, portandolo a 49 app.

[Release ufficiale](https://github.com/blueshockz47/NS2xN64-Enhanced/releases/tag/v1.0.0-Stable) · [Verifiche](https://github.com/blueshockz47/NS2xN64-Enhanced/blob/main/VERIFICATION.md) · [Installer](https://github.com/yyoossk/kaihen-installer/releases/tag/20261212-1202).
