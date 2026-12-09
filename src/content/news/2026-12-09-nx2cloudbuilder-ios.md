---
slug: "nx2cloudbuilder-ios"
title: "NX2CloudBuilder: controllare le compilazioni NX2Apple direttamente da iOS"
description: "Un progetto complementare delega la compilazione a GitHub Actions e gestisce i profili da smartphone."
date: "2026-12-09"
category: pc-accessori
featured: false
projects: ["nx2cloudbuilder","nx2apple"]
sources: ["https://github.com/abc09-lab/NX2CloudBuilder","https://github.com/abc09-lab/NX2CloudBuilder/releases/tag/cloud-builder-app","https://github.com/abc09-lab/NX2CloudBuilder/releases/tag/nx2apple-shell"]
cover: "images/covers/news/nx2cloudbuilder-ios.svg"
coverAlt: "NX2CloudBuilder — Build cloud da iOS"
---

NX2CloudBuilder è un progetto complementare a NX2Apple che propone di controllare da iPhone le compilazioni eseguite tramite GitHub Actions. Il tag della shell risulta sincronizzato con NX2Apple 1.5.4 il 7 dicembre, mentre il changelog dell'app indica la 2.3.3 l'8 dicembre.

## Che cosa automatizza

Il controller gestisce tre modalità di compilazione (shell condivisa, pacchetto autonomo e shell pulita), conserva i profili e offre diagnostica dei fallimenti. Non elimina il lavoro del motore di ricompilazione: lo sposta su un ambiente cloud. Non è un nuovo emulatore né un exploit della console.

## Credenziali e dati

Il progetto richiede un token GitHub con permessi di scrittura e documenta la cifratura locale dei parametri. Non abbiamo verificato indipendentemente questa implementazione o la sicurezza dei workflow. È importante limitare i permessi, non inserire credenziali in repository pubblici e non distribuire file di gioco o output protetti. Disponibilità e compatibilità dei pacchetti non sono state provate direttamente. [Repository](https://github.com/abc09-lab/NX2CloudBuilder) e [release dell'app](https://github.com/abc09-lab/NX2CloudBuilder/releases/tag/cloud-builder-app).
