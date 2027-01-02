---
slug: "ounce2nx-giochi-switch2-su-switch1"
title: "Ounce2NX: giochi Switch 2 sulla prima Switch? Il runtime sperimentale"
description: "La release 0.1.8.1 migliora la grafica e la stabilità di alcuni giochi Switch 2 adattati alla prima Switch modificata."
date: "2026-12-07"
category: porting
featured: false
projects: ["ounce2nx","pkp2nx"]
sources: ["https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.1","https://github.com/traumzip/Ounce2NX/blob/v0.1.1/docs/faq.md","https://github.com/traumzip/Ounce2NX/blob/v0.1.1/docs/profile.md","https://github.com/traumzip/Ounce2NX","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.2","https://github.com/traumzip/Ounce2NX/commit/90540279ccf594c7b6d7a1da196ee42b59fd1c50","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.3","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.4","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.4.1","https://gbatemp.net/news/switch-2-games-are-now-running-on-the-original-switch.687333/","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.5","https://github.com/traumzip/Ounce2NX/pull/78","https://github.com/traumzip/Ounce2NX/pull/79","https://github.com/traumzip/Ounce2NX/pull/81","https://github.com/traumzip/Ounce2NX/pull/82","https://github.com/traumzip/Ounce2NX/pull/83","https://github.com/traumzip/Ounce2NX/pull/84","https://github.com/jerbanpls/pkp2nx-rw","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.6","https://github.com/jerbanpls/pkp2nx-rw/releases/tag/vPKP1.1","https://github.com/RalphElMurr/ounce2nx-lsfg/commit/2894931f648104742cc79d87f424de06521a6cfc","https://github.com/RalphElMurr/ounce2nx-lsfg/commit/69e8db868fcb3242af15f3aa307902727b6add89","https://github.com/jerbanpls/pkp2nx-rw/releases","https://github.com/traumzip/Ounce2NX/commit/61aaa691c87f34bd940b708667a2b52ea0f2db83","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.6.3","https://github.com/jerbanpls/pkp2nx-rw/commit/7f5acb91ab865bbac494f3a6a6f99f7ddf53fe3f","https://github.com/jerbanpls/pkp2nx-rw/commit/2515256345fd86fdded48a755613df9f700109f3","https://github.com/jerbanpls/pkp2nx-rw/releases/tag/vPKP1.3.2","https://github.com/jerbanpls/pkp2nx-rw/commit/69ce5c820ee98a4bd39e0c3449e8607265d9673b","https://github.com/jerbanpls/pkp2nx-rw/commit/05e4e76bf9e1df3a88989327e6572bc1edcf663c","https://github.com/traumzip/Ounce2NX/commit/26325aa4f36d02e3d9458894a9d510ef5d4d7cec","https://github.com/bl3ff0/Ounce2NX-MarioKartWorld","https://github.com/bl3ff0/Ounce2NX-MarioKartWorld/commit/de5e2f3f125084fbd83f3ea711f7f30761319f7c","https://github.com/P4rfa1t/Ounce2NX/releases/tag/v0.1.8-r3","https://github.com/P4rfa1t/Ounce2NX/commit/14a9b632d5aff8955fb721c7bebfec6a330c343c","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.8","https://github.com/traumzip/Ounce2NX/commit/78c3e2592fcfd89702694bae2733370a9336b427","https://github.com/stylesp2/Ounce2NX-mouse/commit/6a8cf77c75c96ddbe258d0f63eae17371dc5775e","https://github.com/stylesp2/Ounce2NX-mouse/commit/b0da1c287cfc7a01da9320eda50285116984952c","https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.8.1"]
cover: "images/covers/news/ounce2nx-giochi-switch2-su-switch1.svg"
coverAlt: "Ounce2NX — Switch 2 su Switch 1"
---

Il 6 dicembre traumzip ha pubblicato Ounce2NX v0.1.1, con un'applicazione desktop Linux e strumenti precompilati. L'obiettivo è ambizioso: adattare alcuni giochi Switch 2 alla prima Nintendo Switch, senza emulare integralmente la nuova console.

## Come funziona

Le due console condividono l'architettura ARM64, ma non tutte le istruzioni, i servizi di sistema e le capacità grafiche. Il progetto esegue direttamente il codice compatibile e supplisce alle differenze attraverso un runtime. Gli shader vengono tradotti e compilati sul PC per la GPU della prima Switch. Ogni gioco richiede un profilo specifico, con impostazioni e correzioni legate alla versione del titolo. Non basta quindi che un gioco sia ARM64 per renderlo compatibile.

## Quali giochi?

La FAQ della versione 0.1.1 indica Pokopia e Mario Tennis Fever, mentre Fast Fusion è ancora in lavorazione. L'autore avverte di cali di frame rate e difetti grafici; gli altri giochi non sono stati testati. Il runtime produce immagini a 1280 × 720 e il funzionamento in dock non è stato verificato. Non abbiamo benchmark indipendenti né conferma che i giochi siano completabili dall'inizio alla fine.

## Requisiti

Occorrono una prima Switch modificata con Atmosphère e supporto ai titoli non firmati, un PC Linux o Windows con WSL2, il dump di un gioco posseduto e le chiavi della propria console. La release contiene il toolkit e l'AppImage, non giochi o chiavi. Il firmware numerico non è specificato. Non è un jailbreak Switch 2 e non estende la compatibilità di kaiHEN: è un progetto sperimentale di adattamento tra generazioni.

## Aggiornamento del 7 dicembre — versione 0.1.2

La nuova release corregge un errore nella traduzione degli shader che, in Fast Fusion, faceva sovrapporre il terreno desertico alla pista. Il compilatore ora gestisce correttamente la derivata verticale dFdy. Inoltre, quando si aggiorna il compilatore, vengono ricostruiti soltanto gli shader modificati: si può scegliere se riscrivere il pacchetto completo o produrre un piccolo pacchetto correttivo. La release include nuovamente AppImage e strumenti precompilati per Linux. La correzione non dimostra che Fast Fusion sia interamente giocabile né amplia la compatibilità firmware.

## Aggiornamento dell'8 dicembre — Ounce2NX 0.1.3

La release del 7 dicembre introduce FXAA come alternativa per i giochi che usano DLSS, non disponibile sulla prima Switch. Aggiunge risoluzioni interne fino a 448 × 252, correzioni shader, ripresa delle compilazioni e gestione della disinstallazione. Occorre ricostruire i titoli per questa versione. Non dimostra piena giocabilità dei titoli in lavorazione o nuove compatibilità firmware.

## Aggiornamento del 12 dicembre — versione 0.1.4

La release del 12 dicembre aggiunge il controllo del dettaglio delle texture: ridurlo libera memoria, mentre Pokopia può ora usare anche il dettaglio massimo. Il nuovo estrattore legge shader di RE Engine e Unreal Engine. Il runtime evita di disegnare alcuni oggetti nascosti; Mario Tennis Fever beneficia di ombre più rapide, minore latenza dei comandi e velocità di gioco indipendente dal frame rate. Corrette anche le nuvole di Pokopia. Occorre ricostruire i titoli. AppImage e toolkit Linux sono disponibili; non sono documentati nuovi benchmark indipendenti o compatibilità firmware.

## Aggiornamento del 12 dicembre 2026

La versione 0.1.4.1 disattiva il limitatore rielaborato a 30 FPS di Mario Tennis Fever per correggere un blocco nella modalità torre. È necessario ricostruire i titoli; nessun test indipendente.

[Release](https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.4.1).

## Aggiornamento del 13 dicembre 2026 — Bananza in fase di prototipo

Il 10 dicembre, nella discussione GBAtemp, RadiantDelux ha riferito di aver avviato in-game un prototipo di Donkey Kong Bananza sulla prima Switch, dopo interventi sugli shader e sulle dimensioni dei salvataggi. È un risultato dichiarato da un contributore, non una release stabile né una prova di giocabilità completa. Non cambia i requisiti del runtime.

- [Fonte](https://gbatemp.net/news/switch-2-games-are-now-running-on-the-original-switch.687333/)

## Aggiornamento del 16 dicembre 2026

La versione 0.1.5 aggiunge il supporto sperimentale a Donkey Kong Bananza, con overclock richiesto. Introduce compressione della RAM, uso opzionale del quarto core e miglioramenti allo streaming e alla risoluzione dinamica. Non è compatibilità universale; usare esclusivamente dump propri.

## Aggiornamento del 17 dicembre 2026

Sei proposte del 16 dicembre riguardano modalità handheld in dock, priorità thread, texture, sincronizzazione compute, timing e diagnostica GPU. Non costituiscono una release; il test di regressione della PR 78 non attiva la nuova opzione.

## Aggiornamento del 18 dicembre 2026

PKP2NX è un fork separato per Pokopia 3.0.0 e 2.0.1a su Switch 1. L'autore descrive Link Play via ldn_mitm e Cloud Islands su LAN privata, 55 sessioni e 5,8 ore di prova su V1 e Lite con firmware 22.5.0 e Atmosphère 1.12.3 emuMMC. OLED e dock non verificati, niente server ufficiali. La versione del fork segue una numerazione indipendente.

[Fonte originale](https://github.com/jerbanpls/pkp2nx-rw).

## Aggiornamento del 18 dicembre 2026

La release del 18 dicembre aggiunge supporto a Pokopia 3.0.0, Mewgenics sperimentale, DLC da dump propri e profili prestazioni. Corregge caricamento livelli e memoria di Donkey Kong Bananza sulle console da 4 GB. Occorre ricostruire i giochi; target Switch 1 modificata, firmware esatto non verificato.

[Fonte originale](https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.6).

## Aggiornamento del 19 dicembre 2026

Il 18 dicembre è uscita **PKP2NX vPKP1.1**, una release del fork di jerbanpls dedicato a Pokopia sulla prima Switch. La nuova opzione LSFG crea immagini intermedie e richiede una licenza personale di Lossless Scaling. È disattivata di default e può introdurre ritardo nei comandi, difetti grafici o crash. Il contatore dei fotogrammi visualizzati va quindi distinto dalla velocità effettiva del gioco.

## Aggiornamento del 19 dicembre 2026

**Ounce2NX-LSFG** è una [patch separata](https://github.com/RalphElMurr/ounce2nx-lsfg/commit/2894931f648104742cc79d87f424de06521a6cfc) per il runtime 0.1.6. RalphElMurr riferisce prove su una sola Switch di prima generazione con Pokopia e Donkey Kong Bananza. Richiede una copia personale di Lossless Scaling. Il [dato di 20 × 2 per Bananza](https://github.com/RalphElMurr/ounce2nx-lsfg/commit/69e8db868fcb3242af15f3aa307902727b6add89) indica che tra i 20 fotogrammi calcolati ogni secondo se ne inseriscono altri 20. I comandi conservano la risposta del gioco di partenza.

Anche il ramo dedicato a Pokopia si è mosso. La [serie di anteprime PKP1.2](https://github.com/jerbanpls/pkp2nx-rw/releases) introduce aggiornamenti dalla console e l’editor sperimentale PokoHexNX, che crea una copia separata del salvataggio. La pre3 è una build interna. Per l’uso quotidiano lo sviluppatore consiglia di aspettare la 1.2.

## Aggiornamento del 20 dicembre 2026 — Donkey Kong Bananza torna al menu

La **0.1.6.3** del 19 dicembre corregge secondo l’autore il crash al menu introdotto nelle due versioni precedenti. Per beneficiare della correzione occorre ricreare la conversione. Il progetto riguarda la prima Switch.

[Fonte originale](https://github.com/traumzip/Ounce2NX/commit/61aaa691c87f34bd940b708667a2b52ea0f2db83)

## Aggiornamento del 20 dicembre 2026 — Pokopia sulla prima Switch, corretti i tempi di gioco

Il 20 dicembre il fork **PKP2NX** ha integrato tre correzioni per Pokopia. Riguardano la velocità del testo, la camminata più rapida e la durata estesa delle giornate. Secondo la FAQ il passaggio alla 1.3 richiede il PC una volta.

Il README indica PKP1.3 come ultima versione, mentre nella pagina delle release che abbiamo potuto consultare compare ancora PKP1.2. Le modifiche sono nei sorgenti. La disponibilità del pacchetto finale 1.3 resta da confermare.

[Modifiche](https://github.com/jerbanpls/pkp2nx-rw/commit/7f5acb91ab865bbac494f3a6a6f99f7ddf53fe3f) · [FAQ](https://github.com/jerbanpls/pkp2nx-rw/commit/2515256345fd86fdded48a755613df9f700109f3) · [Release](https://github.com/jerbanpls/pkp2nx-rw/releases)

## Aggiornamento del 21 dicembre 2026 — Pokopia accoglie le traduzioni della community

La release **PKP1.3.2** del 21 dicembre conferma la disponibilità pubblica della serie 1.3. Ora Pokopia può usare traduzioni della community senza sostituire i testi originali. Se il pacchetto è destinato a una versione diversa del gioco, il programma lo rifiuta e spiega il motivo.

La versione per computer aggiunge un controllo per individuare copie incomplete. Le traduzioni non sono incluse e il team non ha ancora verificato la funzione su console.

[Fonte originale](https://github.com/jerbanpls/pkp2nx-rw/releases/tag/vPKP1.3.2)

## Aggiornamento del 24 dicembre 2026 — Pokopia, indicazioni dei pulsanti più chiare

Nel ramo pkp2nx-rw cambiano i suggerimenti per i comandi di salvataggio, Pokédex e creazione degli oggetti. La prova riferita dall’autore riguarda una Switch V2 con gioco 3.0.0, quindi una revisione della prima Switch. Il lavoro riguarda i menu e non dimostra progressi nelle prestazioni.

[Fonte 1](https://github.com/jerbanpls/pkp2nx-rw/commit/69ce5c820ee98a4bd39e0c3449e8607265d9673b) · [Fonte 2](https://github.com/jerbanpls/pkp2nx-rw/commit/05e4e76bf9e1df3a88989327e6572bc1edcf663c)

## Aggiornamento del 25 dicembre 2026 — Donkey Kong Bananza, risolti due arresti nei menu

Il changelog della 0.1.7.1 segnala una correzione per gli arresti nel guardaroba e nella scheda di stato. Per applicarla, gli sviluppatori chiedono di rigenerare le immagini dei menu con la nuova versione prima di ricostruire il titolo. Si possono conservare filmati e pacchetto shader della 0.1.7.

Su Windows è stato corretto anche un errore di accesso che poteva comparire dopo aver eseguito il programma come amministratore. Il supporto a Bananza resta sperimentale.

[Fonte 1](https://github.com/traumzip/Ounce2NX/commit/26325aa4f36d02e3d9458894a9d510ef5d4d7cec)

## Aggiornamento del 27 dicembre 2026 — Mario Kart World sulla prima Switch, i limiti della prova

Il 26 dicembre bl3ff0 ha documentato un fork indipendente di Ounce2NX per Mario Kart World 1.0.0. Nella gara con 24 kart l’autore riporta 28,5–29,8 fps con uscita a 720p. Nelle sessioni lunghe il dato scende a 20–28 fps e peggiora anche la qualità dell’immagine.

La prova riguarda una sola Switch OLED da 4 GB con frequenze aumentate. Mancano risultati alle frequenze standard, in modalità TV e su un intero trofeo. Non si può quindi estendere il risultato a tutte le Switch o alle versioni aggiornate del gioco.

[Progetto su GitHub](https://github.com/bl3ff0/Ounce2NX-MarioKartWorld) · [Modifica documentata](https://github.com/bl3ff0/Ounce2NX-MarioKartWorld/commit/de5e2f3f125084fbd83f3ea711f7f30761319f7c)

## Aggiornamento del 30 dicembre 2026 — Il fork di P4rfa1t arriva a 0.1.8-r3

Il fork di P4rfa1t (distinto dall'upstream di traumzip) ha pubblicato v0.1.8-r3 il 30 dicembre alle 12:10 UTC. Il changelog descrive correzioni delle schermate nere dovute alla gestione dei pool NVN, memoria GPU compressa, swap su SD e ottimizzazioni dei profili di Persona 3 Reload, Fire Emblem: Fortune's Weave, The Adventures of Elliot e PRAGMATA. La release elenca toolkit Windows/Linux, AppImage e NRO con checksum; i test automatici dichiarati nel documento di sviluppo non sostituiscono il collaudo hardware, ancora pendente per la build r3. Non attribuiamo alla nuova versione i benchmark delle build precedenti. Il progetto resta destinato alla prima Switch modificata, non a Switch 2.

[Release del fork](https://github.com/P4rfa1t/Ounce2NX/releases/tag/v0.1.8-r3) · [Changelog e verifica del candidato](https://github.com/P4rfa1t/Ounce2NX/commit/14a9b632d5aff8955fb721c7bebfec6a330c343c)

## Aggiornamento del 31 dicembre 2026 — Ounce2NX 0.1.8 ufficiale: aggiornamenti dalla console

La versione ufficiale 0.1.8 di traumzip, pubblicata il 28 dicembre alle 20:26 UTC, permette di aggiornare i titoli già convertiti direttamente dalla prima Switch. Per Pokopia introduce gli eventi legati al calendario e la generazione opzionale di fotogrammi, che richiede una licenza personale di Lossless Scaling. L'autore segnala prestazioni migliori in modalità portatile, ma nelle aree affollate rimane il limite della CPU. Per Donkey Kong Bananza dichiara circa il 10% di velocità in più nelle scene impegnative e correzioni dei crash; Mario Tennis Fever recupera il disegno dell'erba tridimensionale. La release raccomanda di ricostruire titoli e shader di questi tre giochi. Sono elencati toolkit, AppImage, pacchetti Windows e macOS beta e NRO con checksum; non sono stati collaudati indipendentemente. È la release upstream, distinta dal fork di P4rfa1t.

[Fonte 1](https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.8) · [Fonte 2](https://github.com/traumzip/Ounce2NX/commit/78c3e2592fcfd89702694bae2733370a9336b427)

## Aggiornamento del 2 gennaio 2027 — MOUSE: P.I. For Hire, corretta la frusta nel fork

Il 2 gennaio stylesp2 ha corretto nel fork Ounce2NX-mouse un blocco grafico di MOUSE: P.I. For Hire legato all'uso della frusta. Ounce2NX adatta giochi per Switch 2 alla prima Switch modificata; il fork è distinto dal progetto originale di traumzip. La modifica è nei sorgenti, senza una nuova release verificata. L'autore riferisce che ora funzionano anche le oscillazioni con la corda; non dimostra però che tutto il gioco sia completabile o che il risultato valga per ogni console.

### Approfondimento tecnico

Il runtime grafico traduce le richieste NVN verso deko3d. Prima della correzione, quando il gioco scollegava un programma shader, potevano restare attivi gli stadi di tassellazione o geometria del programma precedente, impedendo il disegno successivo. Il nuovo codice disattiva gli stadi interessati quando manca un programma e aggiorna lo stato interno. La documentazione riporta inoltre 37 minuti senza svuotamenti del buffer audio nella prova descritta; non sono misure indipendenti. Firmware esatto non indicato. Il gioco non è incluso e la compatibilità resta sperimentale.

[Correzione del runtime](https://github.com/stylesp2/Ounce2NX-mouse/commit/6a8cf77c75c96ddbe258d0f63eae17371dc5775e) · [Risultati dichiarati](https://github.com/stylesp2/Ounce2NX-mouse/commit/b0da1c287cfc7a01da9320eda50285116984952c)

## Aggiornamento del 2 gennaio 2027 — Ounce2NX 0.1.8.1 migliora grafica e caricamenti

Ounce2NX adatta alcuni giochi Switch 2 alla prima Switch modificata. La versione ufficiale 0.1.8.1 di traumzip, pubblicata il 2 gennaio alle 16:09 italiane, introduce un filtro per rendere più nitida l'immagine e corregge blocchi durante caricamenti e filmati. Donkey Kong Bananza non è più classificato come sperimentale dall'autore: questo non garantisce compatibilità completa. La release riguarda Switch 1, non un nuovo jailbreak di Switch 2.

### Approfondimento tecnico

SGSR 1 diventa il filtro di ridimensionamento predefinito salvo impostazioni personalizzate; la nitidezza è regolabile da 0 a 100%. Il quarto core CPU può eseguire attività di supporto del gioco quando libero. Le note indicano correzioni dei buffer grafici, della memoria GPU e degli shader, oltre a una compilazione dei pacchetti shader più rapida di circa un quarto secondo l'autore. La release elenca 11 asset, con strumenti desktop e app per console. Non è richiesta la ricostruzione dei titoli già preparati con 0.1.8 secondo le note. Firmware numerico non specificato, nessun benchmark indipendente. Solo copie personali.

[Fonte originale 1](https://github.com/traumzip/Ounce2NX/releases/tag/v0.1.8.1)
