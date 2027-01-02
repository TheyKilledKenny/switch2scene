# Switch 2 Scene

Portale editoriale indipendente in italiano dedicato a homebrew, ricerca, modding ed emulazione Nintendo Switch 2.

Sito: https://theykilledkenny.github.io/switch2scene/

## Sviluppo
Node.js 22+, npm. `npm install` per installare le dipendenze, `npm run dev` per lo sviluppo locale.
- `npm run check`: valida contenuti, copertine, navigazione e corrispondenza dell'indice news con gli articoli e il catalogo.
- `npm run index:news`: rigenera l'indice news completo; `node scripts/generate-news-index.mjs --incremental <percorsi .md modificati>` aggiorna l'indice per un lotto editoriale (anche catalogo).
- `npm run build`: genera il sito Astro, l'indice Pagefind e verifica la navigazione nelle pagine HTML generate.
- `npm run preview`: serve il risultato della build.

Astro e Pagefind generano un sito statico senza server applicativo.

## Pubblicazione
Settings → Pages → Build and deployment → Source: GitHub Actions. Il workflow `.github/workflows/pages.yml` usa Node.js 22 per la build e Actions compatibili con Node.js 24. Un commit su main avvia validazione, compilazione e deploy; è disponibile anche l'avvio manuale dalla scheda Actions.

## Contenuti e interfaccia
- `src/content/news/*.md`: articoli con slug, title, description, date (ISO), category, featured (facoltativo), projects (slug), sources (URL), draft (facoltativo), cover, coverAlt e, per immagini di terzi, coverSource/coverCredit.
- `public/news-index.json`: indice strutturato pubblico e consultabile via GitHub anche senza accesso HTTP al sito, generato automaticamente da frontmatter e catalogo. Include fonti, repository, versioni da URL delle release ed eventuali `eventIds` espliciti; aiuta a trovare articoli pertinenti, non decide l'equivalenza semantica. Non contiene registri privati. Commit insieme alle modifiche editoriali.
- `src/data/projects.json`: schede pubbliche permanenti con funzionalità, requisiti, versioni rilevate, checkedAt e fonti. Per progetti ancora privi di release, la versione è vuota e il collegamento «Repository e sorgenti» porta al repository, non a una pagina di download.
- `templates/covers/`: tre template SVG, linee guida e lista di compatibilità dei contenuti precedenti; `scripts/generate-cover.mjs` genera le copertine 1200×675.
- `public/images/covers/news/` e `public/images/covers/projects/`: asset locali referenziati da news e schede tramite `cover` e `coverAlt`, con attribuzione se necessaria. La build genera PNG per Open Graph e Twitter; non committare le PNG derivate.
- `src/data/scene.json`: situazione tecnica della scena, con data e fonti.
- `src/lib/site.ts`: categorie, collegamenti e selezione contenuti.
- `src/lib/navigation.mjs`: selezione della sezione corrente, gestita anche per sottopagine e deployment con base path.
- `src/styles/global.css`: design system dark responsive.

La homepage presenta in primo piano notizie e progetti della scena tecnica, con sezioni separate per Porting e ricompilazioni e PC e accessori. Le categorie sono condivise tra news, catalogo, navigazione e validazione. Emulatori è riservata all'emulazione eseguita sulla console; software PC/mobile e controller rientrano in PC e accessori. Gli URL degli articoli restano stabili quando cambia la categoria; la navigazione evidenzia la sezione corrente e la rende visibile anche su schermi stretti. Gli articoli riportano la data di pubblicazione; le schede progetto riportano la data dei dati rilevati. I testi pubblici sono rivolti ai lettori. Le notizie e schede relative agli entrypoint riportano il firmware di riferimento e distinguono le versioni documentate da quelle non verificate.

## Redazione
Consultare AGENTS.md per le regole attuali di sviluppo e pubblicazione. Ogni nuovo articolo o aggiornamento editoriale deve essere autosufficiente, con una prima parte accessibile ai principianti e un approfondimento tecnico separato per gli esperti, secondo lo standard editoriale di AGENTS.md. I rapporti del monitoraggio restano privati: ogni monitor ricerca e salva un rapporto indipendente; il giornaliero approfondisce e aggiorna le fonti. L'agente editore legge i nuovi rapporti e l'ultimo esito editoriale; è l'unica attività autorizzata alla pubblicazione automatica di notizie e aggiornamenti editoriali verificati sul sito. Gli archivi storici e gli strumenti di gestione precedenti non sono prerequisiti del flusso ordinario. L'editore usa l'indice news generato e apre solo gli articoli pertinenti, approfondisce fonti originali, riconcilia contenuti esistenti, aggiorna articoli e schede pertinenti, valida il lotto e verifica il deploy GitHub Actions; se non ci sono novità, non crea commit. Guide, modifiche strutturali, codice, workflow e automazioni richiedono approvazione esplicita. L'editore genera autonomamente una copertina per ogni nuovo articolo e progetto; aggiunge quella mancante ai contenuti precedenti soltanto durante modifiche sostanziali. I contenuti legacy sono compatibili senza cover. Istruzioni e comandi in `templates/covers/GUIDELINES.md`. Il testo Telegram è preparato automaticamente dopo verifica della pubblicazione; l'invio e Telegra.ph restano manuali. Non pubblicare registri privati, bozze o credenziali. Mantenere la documentazione coerente con lo stato effettivo del progetto, senza annotazioni storiche.

Progetto indipendente, non affiliato a Nintendo. Solo link a fonti originali e software legittimo; non ospita giochi, chiavi o firmware.
