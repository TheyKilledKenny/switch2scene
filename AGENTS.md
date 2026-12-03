# Switch 2 Scene — regole di sviluppo e redazione

## Architettura e design
- Astro statico, Markdown per gli articoli, JSON validato per i progetti e lo stato scena, CSS locale. Mobile-first. Non introdurre servizi a pagamento o framework client senza approvazione.
- Conservare concept dark: sfondo quasi nero, pannelli grigio scuro, accento rosso, tipografia ad alto contrasto, logo tipografico, navigazione per categorie. Nessun logo Nintendo ufficiale o asset non autorizzato.
- Usare helper url() per tutti i percorsi interni: Pages usa /switch2scene/. Non rompere slug pubblicati. Ricerca Pagefind generata durante build.
- La navigazione principale evidenzia una sola sezione corrente, anche nelle sottopagine: articoli sotto News, schede sotto Catalogo, stato della scena sotto Jailbreak. Usare activeSection() e aria-current; Home è attivo solo in homepage. Su mobile rendere visibile la voce attiva senza spostare verticalmente la pagina.
- Verificare layout a 360px e desktop, navigazione da tastiera e contrasto. Eseguire npm run check e npm run build; i controlli includono le route e il menu HTML generato. Non dichiarare deploy funzionante se non verificato.

## Regole editoriali
- Il sito si rivolge ai lettori, non al proprietario del progetto, al redattore o allo sviluppatore. Italiano, linguaggio tecnico comprensibile, leggermente gamer. Titoli coinvolgenti ma senza trasformare PoC o dichiarazioni in risultati certi.
- Non usare nei testi pubblici riferimenti alla fase di realizzazione, importazione o gestione editoriale (es. archivio iniziale, schede iniziali, sintesi d'archivio). Le news devono invitare alla lettura; non presentarle genericamente come obsolete. Le date di pubblicazione e di aggiornamento sono sufficienti; aggiungere precisazioni temporali quando tecnicamente rilevanti.
- Precedenza a nuovi progetti/capacità e aggiornamenti sostanziali, non ai bump di versione. Fonti originali (repo, release, PR) con data effettiva di pubblicazione; distinguere test dichiarati, indipendenti e ancora da verificare. Per progetti senza release, indicare sorgenti/WIP e usare il repository come collegamento, senza promettere download; mostrare il link «Repository e sorgenti» se non ci sono release verificate. non confondere la data della scoperta con quella della pubblicazione.
- Categorie: Jailbreak, Game loader, Modding, Homebrew, Emulatori (eseguiti sulla console), Porting e ricompilazioni (giochi e porting nativi), PC e accessori (software esterni per PC/mobile e controller), Guide. In homepage dare precedenza alla scena tecnica; porting e PC/accessori hanno sezioni separate e non entrano nella selezione principale. Conservare gli slug quando si riclassifica un articolo; strumenti complementari restano nella propria categoria.
- Articoli datati, immutabili salvo correzioni esplicite; schede progetto aggiornate con checkedAt e changelog essenziale. Non inventare compatibilità, firmware, date, misure o disponibilità. Per exploit, entrypoint e procedure di attivazione, indicare esplicitamente il firmware di riferimento nell'articolo e nei requisiti della scheda progetto; distinguere test dichiarati, compatibilità non verificata e firmware per i quali non risultano bypass. Non estendere un test a tutte le versioni precedenti.
- Non confondere userland, FS, kernel, CFW; mantenere chiari rischi per NAND, salvataggi e account. Niente distribuzione di giochi/chiavi/firmware, link a download pirata o credenziali.
- I dati del registro privato delle attività di monitoraggio non vanno copiati nel repo pubblico. Pubblicare soltanto notizie approvate e metadati pubblici. Non modificare automazioni esistenti senza consenso.
- Preparare le bozze per revisione senza pubblicarle; integrare in main soltanto i contenuti esplicitamente approvati. Per nuovi contenuti preferire branch e PR per revisione quando opportuno. Mantenere draft fuori dal repository pubblico: draft:true esclude dalla build ma non nasconde il sorgente. Nessun token, dati personali o bozze riservate in Git.
- Non inviare messaggi Telegram automaticamente. Generare testo breve e link solo dopo verifica URL pubblico e approvazione.

## Documentazione
- Al termine di ogni modifica aggiornare README.md, AGENTS.md e la documentazione pertinente, affinché descrivano esclusivamente lo stato, le procedure e le regole attuali.
- Sostituire le indicazioni superate anziché aggiungere note cronologiche, sezioni temporanee o registri delle modifiche. Usare la cronologia Git per lo storico.
