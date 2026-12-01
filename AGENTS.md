# Switch 2 Scene — regole di sviluppo e redazione

## Architettura e design
- Astro statico, Markdown per gli articoli, JSON validato per i progetti e lo stato scena, CSS locale. Mobile-first. Non introdurre servizi a pagamento o framework client senza approvazione.
- Conservare concept dark: sfondo quasi nero, pannelli grigio scuro, accento rosso, tipografia ad alto contrasto, logo tipografico, navigazione per categorie. Nessun logo Nintendo ufficiale o asset non autorizzato. Testare viewport 360px e desktop, tastiera e contrasto.
- Usare helper url() per tutti i percorsi interni: Pages usa /switch2scene/. Non rompere slug pubblicati. Ricerca Pagefind generata durante build. Evitare dipendenze inutili.
- Eseguire npm run check e npm run build prima di dichiarare una modifica pronta. Non dichiarare deploy funzionante se non verificato.

## Regole editoriali
- Italiano, linguaggio tecnico comprensibile, leggermente gamer. Titoli coinvolgenti ma senza trasformare PoC o dichiarazioni in risultati certi.
- Precedenza a nuovi progetti/capacità e aggiornamenti sostanziali, non ai bump di versione. Fonti originali (repo, release, PR) con data effettiva di pubblicazione; distinguere test dichiarati, indipendenti e ancora da verificare.
- Articoli storici immutabili salvo correzioni esplicite; schede progetto aggiornate con checkedAt e changelog essenziale. Non inventare compatibilità, firmware, date, misure o disponibilità.
- Non confondere userland, FS, kernel, CFW; mantenere chiari rischi per NAND, salvataggi e account. Niente distribuzione di giochi/chiavi/firmware, link a download pirata o credenziali.
- I dati del registro privato delle attività di monitoraggio non vanno copiati nel repo pubblico. Pubblicare soltanto notizie approvate e metadati pubblici. Non modificare automazioni esistenti senza consenso.
- Per nuovi contenuti preferire branch e PR per revisione. Mantenere draft fuori dal repository pubblico: draft:true esclude dalla build ma non nasconde il sorgente. Nessun token, dati personali o bozze riservate in Git.
- Non inviare messaggi Telegram automaticamente. Generare testo breve e link solo dopo verifica URL pubblico e approvazione.
