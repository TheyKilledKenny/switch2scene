---
slug: "ultrahand-overlay-switch2"
title: "Ultrahand Overlay 2.7.0: disponibile il pacchetto ufficiale per Switch 2"
description: "Il primo pacchetto ufficiale per Switch 2 include il pannello a 672 × 1080 e richiede kaiHEN 1.0.0. Le release 2.7.0 e nx-ovlloader 2.1.0 non sono più contrassegnate come prerelease."
date: "2026-12-09"
category: modding
featured: true
projects: ["ultrahand-overlay-switch2"]
sources: ["https://www.reddit.com/r/switch2hacks/comments/1ygsoe2/ultrahand_overlay_soon/","https://github.com/ppkantorski/Ultrahand-Overlay","https://github.com/ppkantorski/Ultrahand-Overlay/releases/tag/v2.6.5","https://github.com/ppkantorski/Ultrahand-Overlay/releases/tag/v2.7.0","https://github.com/ouncebrew/kaihen/releases","https://github.com/ouncebrew/kaihen/releases/tag/1.0.0","https://github.com/ppkantorski/nx-ovlloader/releases/tag/v2.1.0","https://github.com/ppkantorski/Ultrahand-Overlay/releases/tag/v2.7.1","https://github.com/ppkantorski/Ultrahand-Overlay/commit/73a21ca1cff1d20276c24b2b34388e9778cea6c1","https://github.com/ppkantorski/Ultrahand-Overlay/commit/d855b63f0a8e35c3f7834fe45c0d2332cae03c68","https://github.com/ppkantorski/Ultrahand-Overlay/releases/tag/v2.7.2"]
cover: "images/covers/news/ultrahand-overlay-switch2.svg"
coverAlt: "Ultrahand su Switch 2 — Anteprima kaiHEN"
---

Il primo pacchetto ufficiale per Switch 2 include il pannello a 672 × 1080 e richiede kaiHEN 1.0.0. Le release 2.7.0 e nx-ovlloader 2.1.0 non sono più contrassegnate come prerelease.

## Anteprima del 9 dicembre 2026

Il 9 dicembre lo sviluppatore di Ultrahand ha annunciato su Reddit i primi risultati del porting su Switch 2. Riferisce che l'ambiente overlay funziona stabilmente con kaiHEN e che ha già ricompilato UltraGB senza riscontrare problemi nelle proprie prove. È un'anteprima, non una nuova release o un nuovo jailbreak.

## Overlay a 1080p

Rispetto ai 720p della prima Switch, l'autore indica una risoluzione di 1080p per gli overlay e 32 MB di memoria riservata. Il menu può offrire un ambiente grafico sovrapposto alle applicazioni, ma questo non dimostra automaticamente la compatibilità di tutti i plugin o dei servizi della prima console. L'effetto vetro sfocato richiede ancora lavoro e potrebbe mancare nella prima versione.

## Quando arriva?

L'autore prevede la distribuzione dopo Ultrahand 2.6.6. Nei commenti indica branch separati per libultrahand e nx-ovlloader, con integrazione ancora preliminare e senza istruzioni definitive. Al 9 dicembre la pagina delle release ufficiali mostra ancora la 2.6.5 del 6 dicembre: non è una release Switch 2 verificata. Il firmware esatto del test non è dichiarato e non ci sono prove indipendenti di compatibilità o stabilità. Non installare la release esistente presumendo che supporti Switch 2.

[Annuncio originale](https://www.reddit.com/r/switch2hacks/comments/1ygsoe2/ultrahand_overlay_soon/) · [Repository](https://github.com/ppkantorski/Ultrahand-Overlay).

## Aggiornamento del 29 dicembre 2026 — Ultrahand 2.7.0 in anteprima per Switch 2

Il progetto distribuisce per la prima volta un pacchetto ufficiale per Switch 2. Le note richiedono kaiHEN 1.0.0 o successivo e segnalano che la release richiesta è ancora in attesa di pubblicazione. Gli overlay della prima Switch vanno ricompilati.

Tenendo premuto C per mezzo secondo si apre il pannello. La modalità ad alta definizione porta il testo a 672 × 1080 e si disattiva se la memoria scarseggia. Si possono riservare da 32 a 64 MB, con 48 MB come valore iniziale.

[Fonte 1](https://github.com/ppkantorski/Ultrahand-Overlay/releases/tag/v2.7.0) · [Fonte 2](https://github.com/ouncebrew/kaihen/releases)

## Aggiornamento del 30 dicembre 2026 — kaiHEN 1.0.0 è disponibile

Con kaiHEN 1.0.0 pubblicato il 29 dicembre, il requisito di Ultrahand è ora soddisfatto in linea di principio. Ultrahand 2.7.0 e nx-ovlloader 2.1.0 erano inizialmente indicati come prerelease: i rispettivi archivi dedicati a Switch 2 sono presenti nelle release ufficiali. Il loader accetta solo overlay compilati per Switch 2 e introduce il recupero dopo il crash di un overlay; non è una garanzia contro ogni blocco. Il pannello offre sfondo sfocato dinamico, notifiche aggiornabili e protezioni dei percorsi di sistema. Su Switch 2 non sono disponibili screenshot comprensivi dell'overlay, riavvio a payload e volume oltre il 100%. Nessun test indipendente del pacchetto con kaiHEN 1.0.0 è qui documentato.

[Release kaiHEN 1.0.0](https://github.com/ouncebrew/kaihen/releases/tag/1.0.0) · [nx-ovlloader 2.1.0](https://github.com/ppkantorski/nx-ovlloader/releases/tag/v2.1.0).

## Precisazione del 30 dicembre 2026 — Stato delle release

I metadati GitHub di entrambe le versioni ora indicano release pubbliche, non prerelease. Gli archivi dedicati `sdout-ounce.zip` e `nx-ovlloader-ounce.zip` sono elencati nelle rispettive release del 29 dicembre. Questo non equivale a una verifica indipendente della stabilità su console.

## Aggiornamento del 31 dicembre 2026 — Ultrahand 2.7.1 ripristina i controlli

La release 2.7.1 corregge un problema presente su entrambe le console: la pagina dei controlli predefiniti poteva non apparire dopo un'installazione pulita o un aggiornamento dalla 2.6.5 o precedente. Su Switch 2 resta necessario kaiHEN 1.0.0 o successivo. Non è un'estensione del supporto firmware; non abbiamo provato il pacchetto su console.

[Fonte 1](https://github.com/ppkantorski/Ultrahand-Overlay/releases/tag/v2.7.1)

## Aggiornamento del 1° gennaio 2027 — Automazioni all'uscita e allo spegnimento nei sorgenti 2.7.2

Il 1° gennaio alle 09:45 italiane sono state integrate nei sorgenti della 2.7.2 correzioni alle azioni dei pacchetti eseguite quando si lascia Ultrahand: nascondere semplicemente il pannello non equivale a uscirne. Sono previste anche due nuove sezioni per eseguire azioni prima di riavvio e spegnimento richiesti dall'overlay. Alle 10:17 è stato aggiornato il riferimento alla versione. La pagina delle release ufficiali consultata mostra ancora la 2.7.1, che richiede kaiHEN 1.0.0 o successivo su Switch 2. Non sono stati verificati binari, firmware specifico o test hardware della 2.7.2.

[Fonte originale 1](https://github.com/ppkantorski/Ultrahand-Overlay/commit/73a21ca1cff1d20276c24b2b34388e9778cea6c1) · [Fonte originale 2](https://github.com/ppkantorski/Ultrahand-Overlay/commit/d855b63f0a8e35c3f7834fe45c0d2332cae03c68)

## Aggiornamento del 1° gennaio 2027 — Release 2.7.2 pubblicata

La release ufficiale 2.7.2 del 1° gennaio è ora pubblica. Oltre alle automazioni di uscita, riavvio e spegnimento, l'overlay resta visibile durante il passaggio tra modalità portatile e dock; corrette anche anomalie dell'effetto Frosted Glass. Gli eventi di riavvio e spegnimento si applicano ai comandi di Ultrahand, non al menu di sistema o al pulsante fisico. La release è compilata con libultrahand 2.7.2; sono indicati sette asset, il cui elenco non è stato verificato. Su Switch 2 resta il requisito kaiHEN 1.0.0 o successivo; firmware preciso e test indipendenti non confermati.

[Release ufficiale 2.7.2](https://github.com/ppkantorski/Ultrahand-Overlay/releases/tag/v2.7.2)
