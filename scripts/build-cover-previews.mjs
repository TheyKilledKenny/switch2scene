import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {loadCoverRecords,socialPath} from './cover-utils.mjs';
const covers=new Set(['hero.svg',...loadCoverRecords().filter(r=>r.cover&&!r.draft).map(r=>r.cover)]);
for(const cover of covers){
  const target=path.join('dist',socialPath(cover));
  fs.mkdirSync(path.dirname(target),{recursive:true});
  await sharp(path.join('public',cover),{limitInputPixels:20_000_000}).png().toFile(target);
}
console.log('Social PNG previews:',covers.size);
