---
slug: "ns2-homebrew-manager"
title: "NS2 Homebrew Manager confronta le app sul PC con quelle sulla microSD"
description: "NS2 Homebrew Manager riunisce in una pagina locale sul PC un catalogo di homebrew e gli strumenti per sincronizzare i file con Switch 2. Si possono trasferire solo i file cambiati."
date: "2026-12-27"
category: pc-accessori
projects: ["ns2-homebrew-manager"]
sources: ["https://github.com/fsmirne/ns2-homebrew-manager","https://github.com/fsmirne/ns2-homebrew-manager/commit/d373499312a2c20735e16fa3f4989e98ce19ffe6","https://github.com/fsmirne/ns2-homebrew-store","https://github.com/fsmirne/ns2-homebrew-manager/releases/tag/v0.1.1","https://github.com/fsmirne/ns2-homebrew-manager/releases/tag/v0.3.0","https://github.com/fsmirne/ns2-homebrew-manager/commit/4f4f7f6dcaaa45c742e0b22c3b2fa2b83a480dbe","https://github.com/fsmirne/ns2-homebrew-store/commit/523198237e37154dc59ab83ddbf3f391324fa829","https://github.com/fsmirne/ns2-homebrew-manager/releases/tag/v0.6.0","https://github.com/fsmirne/ns2-homebrew-manager/commit/f039cc299de8a4ce0e3d4f62d5484ea08f0aa3ba"]
cover: "images/covers/news/ns2-homebrew-manager.svg"
coverAlt: "NS2 Homebrew Manager — Gestione della microSD"
---

NS2 Homebrew Manager riunisce in una pagina locale sul PC un catalogo di homebrew e gli strumenti per sincronizzare i file con Switch 2. Si possono trasferire solo i file cambiati.

## Gestione della microSD

Il catalogo associato, NS2 Homebrew Store, prevede un aggiornamento ogni sei ore. Si possono anche importare file NRO, ZIP e OVL. Il 26 dicembre gli sviluppatori hanno corretto il riconoscimento delle unità di Windows durante la ricerca dei dispositivi MTP.

## Che cosa serve

Il progetto documenta il collegamento MTP su Windows, Linux e macOS e la gestione diretta della microSD. Per eseguire le app sulla console serve un ambiente homebrew compatibile.

La presenza di un’app nel catalogo non garantisce il funzionamento sulla propria configurazione. Il codice della 0.1.0 è pubblico. Non abbiamo provato il trasferimento su hardware.

[Documentazione del progetto](https://github.com/fsmirne/ns2-homebrew-manager)

[Fonte 1](https://github.com/fsmirne/ns2-homebrew-manager/commit/d373499312a2c20735e16fa3f4989e98ce19ffe6) · [Fonte 2](https://github.com/fsmirne/ns2-homebrew-store)

## Aggiornamento del 27 dicembre 2026 — Versione 0.1.1

La 0.1.1 include eseguibili per computer e un file di controllo. Scegli la variante per il sistema operativo e il processore del PC.

[Versione 0.1.1 su GitHub, 26 dicembre 2026](https://github.com/fsmirne/ns2-homebrew-manager/releases/tag/v0.1.1)

## Aggiornamento del 28 dicembre 2026 — Aggiornamenti direttamente dal pannello

NS2 Homebrew Manager 0.3.0 permette di aggiornare anche il gestore dal pannello sul computer. Prima di procedere si può distinguere la versione del programma da quelle delle app che compaiono nella libreria.

Il catalogo associato al progetto viene aggiornato separatamente. Una modifica del 27 dicembre ha portato la raccolta a 226 app e introdotto ulteriori controlli sugli archivi ZIP.

[Fonte 1](https://github.com/fsmirne/ns2-homebrew-manager/releases/tag/v0.3.0) · [Fonte 2](https://github.com/fsmirne/ns2-homebrew-manager/commit/4f4f7f6dcaaa45c742e0b22c3b2fa2b83a480dbe) · [Fonte 3](https://github.com/fsmirne/ns2-homebrew-store/commit/523198237e37154dc59ab83ddbf3f391324fa829)

## Aggiornamento del 30 dicembre 2026 — La 0.6.0 supporta HPAK e le dipendenze dei pacchetti

Con la release del 30 dicembre (04:03 UTC), il gestore desktop di fsmirne supporta anche i repository HPAK tramite i loro cataloghi JSON. Il codice aggiunge informazioni su licenza e dipendenze, una finestra di dettaglio dei pacchetti e la possibilità di installare le dipendenze insieme all'app. Tiene inoltre conto dei file ancora attribuiti ad altri pacchetti quando applica le rimozioni previste dal catalogo: una protezione utile, ma non una garanzia contro ogni perdita di dati.

La release pubblica contiene eseguibili Windows x64, Linux x64 e macOS ARM64 con checksum. Il gestore opera sul computer; per usare gli homebrew resta necessario un ambiente compatibile sulla Switch 2. Non va confuso con KaiHEN Manager, che opera direttamente sulla console. Non abbiamo effettuato test dei binari o dei trasferimenti su hardware.

[Fonte 1](https://github.com/fsmirne/ns2-homebrew-manager/releases/tag/v0.6.0) · [Fonte 2](https://github.com/fsmirne/ns2-homebrew-manager/commit/f039cc299de8a4ce0e3d4f62d5484ea08f0aa3ba)
