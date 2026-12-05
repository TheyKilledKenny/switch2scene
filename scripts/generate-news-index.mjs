import fs from 'node:fs';
import assert from 'node:assert/strict';
function unique(values){return [...new Set(values.filter(Boolean))].sort();}
function repoRoot(u){
 if(typeof u!=="string")return null;
 const match=u.match(/^https:\/\/(?:www\.)?(github\.com|api\.github\.com|gitlab\.com)\/([^?#]+)/i);
 if(!match)return null;let host=match[1].toLowerCase(),parts=match[2].replace(/\/$/,"").split("/");
 if(host==="api.github.com"){host="github.com";if(parts[0]==="repos")parts.shift();}
 if(host==="github.com"){if(parts.length<2)return null;let key=parts.slice(0,2).join("/").replace(/\.git$/i,"").toLowerCase();if(key==="6rimson/wiicompiled-switch2")key="6rimson/kaikart";return "https://github.com/"+key;}
 const stop=parts.indexOf("-");if(stop>=0)parts=parts.slice(0,stop);return parts.length>=2?"https://gitlab.com/"+parts.join("/"):null;
}
function sourceEvent(u){const r=repoRoot(u);if(!r)return null;const m=u.match(/\/(?:-\/)?(releases\/tag|releases|pull|merge_requests|issues|commit)\/([^?#]+?)(?:\/(?:files|commits))?\/?(?:[?#].*)?$/i);if(!m)return null;let type={"releases/tag":"release","releases":"release","pull":"pull","merge_requests":"pull","issues":"issue","commit":"commit"}[m[1].toLowerCase()];return {repository:r,type,identifier:m[2],url:u};}
function enrich(record,projects){const linked=record.projects.map(s=>projects.find(p=>p.slug===s)?.repository);const repositories=unique([...record.sources,...linked].map(repoRoot));const events=record.sources.map(sourceEvent).filter(Boolean);const versions=unique(events.filter(e=>e.type==="release").map(e=>e.identifier));return {...record,repositories,events,versions};}
function recordFromMarkdown(file,md,projects){const m=md.match(/^---\r?\n([\s\S]+?)\r?\n---(?:\r?\n|$)/);if(!m)throw Error("Missing frontmatter "+file);const fields=Object.fromEntries(m[1].split(/\r?\n/).filter(Boolean).map(l=>{const i=l.indexOf(":");if(i<1)throw Error("Invalid frontmatter "+file);return [l.slice(0,i),l.slice(i+1).trim()]}));const parse=k=>JSON.parse(fields[k]);if(fields.draft==="true")return null;const eventIds=fields.eventIds?parse("eventIds"):[];if(!Array.isArray(eventIds)||eventIds.some(x=>typeof x!=="string"||!x.trim())||eventIds.length!==new Set(eventIds).size)throw Error("Invalid eventIds "+file);const record={file,slug:parse("slug"),title:parse("title"),description:parse("description"),date:parse("date"),category:fields.category,projects:parse("projects"),sources:parse("sources"),eventIds:unique(eventIds)};return enrich(record,projects);}
function makeIndex(records){const articles=records.filter(Boolean).sort((a,b)=>a.slug<b.slug?-1:a.slug>b.slug?1:0);if(new Set(articles.map(a=>a.slug)).size!==articles.length)throw Error("Duplicate index slug");return {schema:1,articles};}
const file='public/news-index.json';
const projects=JSON.parse(fs.readFileSync('src/data/projects.json','utf8'));
const args=process.argv.slice(2);
let index;
if(args[0]==='--incremental'){
  const previous=JSON.parse(fs.readFileSync(file,'utf8'));
  assert(previous.schema===1&&Array.isArray(previous.articles),'Invalid existing index');
  const records=new Map(previous.articles.map(a=>[a.file,enrich(a,projects)]));
  for(const path of args.slice(1)){
    assert(/^src\/content\/news\/[a-zA-Z0-9._-]+\.md$/.test(path),'Invalid news path: '+path);
    records.delete(path);
    if(fs.existsSync(path)){const record=recordFromMarkdown(path,fs.readFileSync(path,'utf8'),projects);if(record)records.set(path,record);}
  }
  index=makeIndex([...records.values()]);
}else{
  const paths=fs.readdirSync('src/content/news').filter(n=>n.endsWith('.md')).sort().map(n=>'src/content/news/'+n);
  index=makeIndex(paths.map(path=>recordFromMarkdown(path,fs.readFileSync(path,'utf8'),projects)));
}
const json=JSON.stringify(index,null,2)+'\n';
if(args[0]==='--check'){
  assert.deepEqual(JSON.parse(fs.readFileSync(file,'utf8')),index,'News index outdated; regenerate with node scripts/generate-news-index.mjs');
  console.log('News index OK:',index.articles.length,'articles');
}else{
  fs.mkdirSync('public',{recursive:true});fs.writeFileSync(file,json);console.log('News index generated:',index.articles.length,'articles');
}
