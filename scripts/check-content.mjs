import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const projects=read('src/data/projects.json');
const scene=read('src/data/scene.json');
const site=fs.readFileSync('src/lib/site.ts','utf8');
const categories=new Set([...site.matchAll(/\{slug:'([^']+)', name:/g)].map(m=>m[1]));
assert(categories.has('porting')&&categories.has('pc-accessori')&&categories.has('jailbreak'),'Missing category');
const validSlug=s=>typeof s==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const validURL=s=>{try{return new URL(s).protocol==='https:'}catch{return false}};
const known=new Set();
for(const p of projects){assert(validSlug(p.slug)&&!known.has(p.slug),'Invalid or duplicate project slug: '+p.slug);known.add(p.slug);assert(categories.has(p.category));assert(validDate(p.checkedAt));assert(validURL(p.repository)&&validURL(p.releases));for(const key of ['name','author','status','description','requirements','details','limits'])assert(typeof p[key]==='string'&&p[key].trim(),key+' missing for '+p.slug);for(const h of p.history)assert(validDate(h.date)&&h.text);}
assert(validDate(scene.checkedAt)&&scene.sources.every(validURL));
const slugs=new Set();
for(const f of fs.readdirSync('src/content/news').filter(f=>f.endsWith('.md'))){const md=fs.readFileSync('src/content/news/'+f,'utf8');const fm=md.match(/^---\n([\s\S]+?)\n---\n/);assert(fm,'Missing frontmatter '+f);const fields=Object.fromEntries(fm[1].split('\n').map(l=>{const i=l.indexOf(':');return [l.slice(0,i),l.slice(i+1).trim()]}));const parse=k=>JSON.parse(fields[k]);const slug=parse('slug');assert(validSlug(slug)&&!slugs.has(slug),'Invalid or duplicate news slug '+slug);slugs.add(slug);assert(validDate(parse('date'))&&categories.has(fields.category));assert(parse('title')&&parse('description'));assert(parse('projects').every(s=>known.has(s)));assert(parse('sources').length>0&&parse('sources').every(validURL));}
console.log('Content validation OK:',projects.length,'projects,',slugs.size,'articles.');
