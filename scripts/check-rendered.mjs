import fs from 'node:fs';
import assert from 'node:assert/strict';
const base='/switch2scene/';
const cases=[
  ['index.html',''],['news/index.html','news/'],
  ['news/hpak-e-nuovi-homebrew/index.html','news/'],
  ['progetti/index.html','progetti/'],['progetti/nx2-flow/index.html','progetti/'],
  ...['jailbreak','loaders','homebrew','emulatori','modding','porting','pc-accessori','guide'].map(s=>['categoria/'+s+'/index.html','categoria/'+s+'/']),
  ['stato/index.html','categoria/jailbreak/'],['cerca/index.html',null]
];
for(const [path,expected] of cases){
  const html=fs.readFileSync('dist/'+path,'utf8');
  const nav=html.match(/<nav\b[^>]*aria-label="Navigazione principale"[^>]*>([\s\S]*?)<\/nav>/);
  assert(nav,'Main navigation missing: '+path);
  const selected=[...nav[1].matchAll(/<a\b[^>]*aria-current="(?:page|location)"[^>]*>/g)].map(m=>m[0].match(/href="([^"]+)"/)?.[1]);
  assert.deepEqual(selected,expected===null?[]:[base+expected],path);
  if(path==='cerca/index.html')assert(/class="search-link"[^>]*aria-current="page"/.test(html));
}
const home=fs.readFileSync('dist/index.html','utf8');
assert(home.includes('Porting e ricompilazioni')&&home.includes('PC e accessori'));
assert(fs.existsSync('dist/news/sonic-riders-rebuilt-crossplay/index.html'));
assert(fs.existsSync('dist/news/cheeky-nands-02-prodinfof/index.html'));
assert(fs.existsSync('dist/news/switch2probridge-xinput/index.html'));
console.log('Rendered navigation and new content checks OK.');

import {loadCoverRecords,socialPath} from './cover-utils.mjs';
assert(fs.existsSync('dist/hero.svg.og.png'),'Missing generic social PNG');
for(const record of loadCoverRecords()){
  if(record.draft)continue;
  const route=record.kind==='projects'?'progetti':'news';
  const page=fs.readFileSync('dist/'+route+'/'+record.slug+'/index.html','utf8');
  const cover=record.cover;
  const social=base+socialPath(cover||'hero.svg');
  assert(page.includes('property="og:image" content="https://theykilledkenny.github.io'+social+'"'),'Wrong social cover: '+record.slug);
  if(cover){
    assert(page.includes('src="'+base+cover+'"'),'Missing detail cover: '+record.slug);
    assert(fs.existsSync('dist/'+cover)&&fs.existsSync('dist/'+socialPath(cover)),'Missing cover assets: '+record.slug);
    const index=fs.readFileSync('dist/'+route+'/index.html','utf8');
    assert(index.includes('src="'+base+cover+'"'),'Missing card cover: '+record.slug);
  }else assert(!page.includes('class="detail-cover"'),'Legacy page has empty cover: '+record.slug);
}
console.log('Rendered cover and social metadata checks OK.');
