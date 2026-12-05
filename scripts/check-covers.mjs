import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {renderCover} from './generate-cover.mjs';
import {loadCoverRecords,validateCover} from './cover-utils.mjs';
const records=loadCoverRecords();
for(const record of records)await validateCover(record);
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'switch2-covers-'));
try{
  for(const [kind,category,title,slug] of [
    ['news','homebrew','Firefox & le app','test-news'],
    ['project','loaders','nx2-flow','test-project'],
    ['highlight','modding','Nuove possibilità per gli sviluppatori','test-highlight']
  ]){
    const c=renderCover({kind,slug,title,subtitle:'Esempio editoriale',category});
    assert(c.svg.includes('width="1200"')&&!/\{\{/.test(c.svg));
    if(title.includes('&'))assert(c.svg.includes('&amp;'));
    const file=path.join(dir,c.cover);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,c.svg);
    await validateCover({kind:kind==='project'?'projects':'news',slug,cover:c.cover,coverAlt:c.alt},dir);
  }
  await assert.rejects(validateCover({kind:'news',slug:'test-missing'}));
  await assert.rejects(validateCover({kind:'news',slug:'test-invalid',cover:'../invalid.svg',coverAlt:'test'}));
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('Cover checks OK:',records.filter(r=>r.cover).length,'published/draft covers;',records.filter(r=>!r.cover&&r.legacy).length,'grandfathered contents.');
