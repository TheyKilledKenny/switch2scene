import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';
export const socialPath=cover=>cover+'.og.png';
export const coverFields=['cover','coverAlt','coverSource','coverCredit'];
const readJSON=p=>JSON.parse(fs.readFileSync(p,'utf8'));
export function loadCoverRecords(){
  const legacy=readJSON('templates/covers/legacy.json');
  const projects=readJSON('src/data/projects.json').map(p=>({kind:'projects',name:p.slug,slug:p.slug,legacy:legacy.projects.includes(p.slug),...Object.fromEntries(coverFields.filter(k=>Object.hasOwn(p,k)).map(k=>[k,p[k]]))}));
  const news=fs.readdirSync('src/content/news').filter(f=>f.endsWith('.md')).map(file=>{
    const md=fs.readFileSync('src/content/news/'+file,'utf8');
    const fm=md.match(/^---\n([\s\S]+?)\n---\n/);assert(fm,'Missing frontmatter '+file);
    const fields=Object.fromEntries(fm[1].split('\n').map(l=>{const i=l.indexOf(':');return [l.slice(0,i),l.slice(i+1).trim()]}));
    return {kind:'news',name:file,slug:JSON.parse(fields.slug),legacy:legacy.news.includes(file),draft:fields.draft==='true',...Object.fromEntries(coverFields.filter(k=>Object.hasOwn(fields,k)).map(k=>[k,JSON.parse(fields[k])]))};
  });
  return [...news,...projects];
}
export async function validateCover(record,publicRoot='public'){
  const {kind,slug,cover,coverAlt,coverSource,coverCredit,legacy,draft}=record;
  if(!cover){
    assert(!Object.hasOwn(record,'cover')&&!coverFields.slice(1).some(k=>Object.hasOwn(record,k)), 'Incomplete cover metadata: '+slug);
    assert(legacy||draft,'New content requires a cover: '+slug);
    return;
  }
  assert(typeof cover==='string'&&new RegExp('^images/covers/'+kind+'/'+slug+'\\.(svg|png|jpe?g|webp)$').test(cover),'Invalid cover path: '+slug);
  assert(typeof coverAlt==='string'&&coverAlt.trim()&&coverAlt.length<=240,'Missing or excessive coverAlt: '+slug);
  assert((coverSource===undefined)===(coverCredit===undefined),'Cover credit/source must be paired: '+slug);
  if(coverSource!==undefined){let u;try{u=new URL(coverSource);}catch{}assert(u?.protocol==='https:'&&typeof coverCredit==='string'&&coverCredit.trim(),'Invalid image source or credit: '+slug);}
  const file=path.join(publicRoot,cover);assert(fs.existsSync(file),'Cover file missing: '+cover);
  assert(fs.statSync(file).size<=2*1024*1024,'Cover exceeds 2 MiB: '+cover);
  const bytes=fs.readFileSync(file);
  if(cover.endsWith('.svg')){
    const xml=bytes.toString('utf8');
    assert(!/<(?:\w+:)?(?:script|foreignObject|image|iframe|object|embed|style|a)\b|<!DOCTYPE|<!ENTITY|\bon\w+\s*=|\b(?:xlink:)?href\s*=|@import|url\(\s*(?!#)|\{\{[A-Z_]+\}\}/i.test(xml),'Unsafe or unfinished SVG: '+cover);
  }else assert(coverSource!==undefined,'Raster cover requires source and credit: '+slug);
  const meta=await sharp(bytes,{limitInputPixels:20_000_000}).metadata();
  const expected=cover.endsWith('.svg')?'svg':/\.jpe?g$/.test(cover)?'jpeg':cover.split('.').at(-1);
  assert(meta.format===expected&&meta.width===1200&&meta.height===675,'Cover must match file type and be 1200x675: '+cover);
}
