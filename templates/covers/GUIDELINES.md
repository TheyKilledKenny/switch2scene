# Copertine editoriali — Switch 2 Scene

## Regola operativa
- Ogni nuovo articolo e ogni nuova scheda progetto deve avere una copertina specifica. I contenuti già presenti in `legacy.json` restano compatibili senza copertina: non effettuare retrofitting in massa. Quando un contenuto precedente riceve una modifica editoriale sostanziale, aggiungere una cover se manca; una correzione di refuso o un mero controllo di versione non obbliga a creare una cover. Non modificare la lista legacy durante la redazione.
- L'agente editore è responsabile della cover e la include nello stesso commit del contenuto. Non occorre l'intervento dell'utente. Se uno screenshot utilizzabile non è disponibile, utilizzare il template locale, senza bloccare la notizia.
- Le cover sono illustrazioni editoriali, non screenshot di test; non suggerire prestazioni o funzionalità non dimostrate.

## Tre modelli
| Modello | Uso | Carattere |
| --- | --- | --- |
| NEWS.svg | Nuova notizia, progetto o funzione | Grafica scura, categoria, titolo breve e simbolo |
| PROJECT.svg | Scheda progetto permanente | Pannello tecnico, nome stabile, funzione; niente versione o stato destinato a invecchiare |
| HIGHLIGHT.svg | Milestone o aggiornamento sostanziale | Accento ambra e grafica più energica; evitare sensazionalismo |

Formato fisso 1200 × 675 (16:9), palette dark e accento rosso del portale, categorie con ciano/verde/viola/rosso; titolo breve in italiano (nome originale del progetto invariato), sottotitolo facoltativo e conciso, alto contrasto, marchio in basso. Niente loghi Nintendo ufficiali, watermark, testo minuto o simboli fuorvianti. Il simbolo cambia secondo la categoria. Usare un titolo specifico, non una cover identica per tutte le notizie.

## Generazione automatica
Dal root del repository, con Node.js:
```sh
node scripts/generate-cover.mjs news firefox-ounce "Firefox su Switch 2" "Prima release pubblica" homebrew
node scripts/generate-cover.mjs project nx2-flow "nx2-flow" "Game manager per Switch 2" loaders
node scripts/generate-cover.mjs highlight video-hardware "Video hardware" "Nuove possibilità di streaming" modding
```
Gli slug negli esempi sono dimostrativi: usare lo slug effettivo del contenuto. Il generatore esegue escape XML e adatta titolo e sottotitolo; se troppo lunghi, accorciarli. Il comando restituisce i metadati JSON da integrare nel contenuto. L'editore può recuperare via GitHub il generatore e i template, eseguirli in un ambiente temporaneo con la stessa struttura, quindi includere solo l'SVG finale nel tree Git. Se Node non è disponibile, usare una sostituzione equivalente con escape XML e impaginazione coerente, senza placeholder residui. Non modificare i template o gli script a ogni articolo.

Percorso cover: `public/images/covers/news/<slug>.svg` per news/highlight, `public/images/covers/projects/<slug>.svg` per progetti. Il valore `cover` nel contenuto non comprende `public/` né slash iniziale. Esempio:
```yaml
cover: "images/covers/news/firefox-ounce.svg"
coverAlt: "Firefox su Switch 2 — Prima release pubblica"
```
Nelle schede JSON usare le stesse chiavi e il percorso projects. `coverAlt` descrive il visual in modo breve e accessibile.

## Immagini originali dei progetti
Preferire un'immagine originale significativa quando l'autore la rende riutilizzabile (licenza o autorizzazione esplicita, non basta che sia pubblica). Verificare fonte e diritti, evitare asset protetti non autorizzati, dati personali, giochi/chiavi/firmware. Usare file locale PNG/JPEG/WebP a 1200×675, massimo 2 MiB, senza hotlink; preservare leggibilità e proporzioni, niente manipolazioni ingannevoli. Aggiungere `coverSource` (URL HTTPS originale) e `coverCredit` (autore/licenza o autorizzazione). Se incerto, template SVG originale. Per SVG non usare script, risorse esterne, link, immagini incorporate, foreignObject, stili esterni o placeholder residui.

## Pubblicazione
- Inserire i metadati, l'asset e il contenuto in un solo commit atomico. Non includere bozze, template modificati o file temporanei.
- `npm run check` valida metadati, percorso, formato, dimensioni, contenuti legacy e SVG; `npm run build` genera automaticamente una PNG locale per le anteprime social e verifica le route.
- Il sito mostra la cover nelle card, nelle pagine e nel primo piano se presente; le pagine legacy non mostrano immagini rotte o spazi vuoti. Le anteprime Open Graph/Twitter puntano alla PNG generata (fallback hero per legacy); non committare i file .og.png.
- Verificare esito CI e deploy dello SHA esatto. Non promettere la comparsa immediata di una preview Telegram: i client possono conservare cache delle immagini.
