# Switch 2 Scene

Portale editoriale indipendente in italiano, dedicato a homebrew, ricerca, modding ed emulazione Nintendo Switch 2.

## Sviluppo
Node.js 22+, npm. `npm install`, `npm run dev`. Per verificare e generare il sito: `npm run check`, `npm run build`, `npm run preview`.
Il sito usa Astro e Pagefind e non richiede un server. Il primo install genera il lockfile: conservarlo nel repository dopo aver verificato la build.

## Pubblicazione
Settings → Pages → Build and deployment → Source: GitHub Actions. Avvia il workflow Pages dalla scheda Actions, oppure pubblica un nuovo commit sul ramo main. URL previsto: https://theykilledkenny.github.io/switch2scene/

## Contenuti
- `src/content/news/*.md`: articoli con slug, title, description, date (ISO), category, featured (facoltativo), projects (slug), sources (URL), draft (facoltativo).
- `src/data/projects.json`: schede pubbliche permanenti. Versione e checkedAt significano ultima verifica, NON ultima versione in assoluto.
- `src/data/scene.json`: fotografia tecnica della scena, con data e fonti.
- `src/lib/site.ts`: categorie, collegamenti e selezione contenuti.
- `src/styles/global.css`: design system dark responsive.

La prima versione contiene sintesi di archivio, non tutti gli articoli storici. Non contiene il registro privato del monitoraggio. Nessuna pubblicazione automatica da fonti non approvate. Gli articoli restano storici; i dati aggiornabili appartengono alle schede progetto. Consultare AGENTS.md prima di modificare.

Progetto indipendente, non affiliato a Nintendo. Solo link a fonti originali e software legittimo; non ospita giochi, chiavi o firmware.
