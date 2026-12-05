import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const types={news:'NEWS',project:'PROJECT',highlight:'HIGHLIGHT'};
const themes={
  jailbreak:['#ff8086','JAILBREAK','<path d="M80 108V76a40 40 0 0 1 77-15M64 108h112v94H64z"/><circle cx="120" cy="149" r="10"/><path d="M120 159v17"/>'],
  loaders:['#65c9f3','GAME LOADER','<rect x="34" y="60" width="172" height="120" rx="18"/><path d="m99 87 55 33-55 33z"/><path d="M63 202h114"/>'],
  homebrew:['#68d6ad','HOMEBREW','<path d="m120 31 84 47v88l-84 47-84-47V78zM36 78l84 47 84-47M120 125v88M78 55l84 47"/>'],
  emulatori:['#a6a4ff','EMULATORI','<rect x="30" y="67" width="180" height="106" rx="28"/><path d="M72 91v46M49 114h46"/><circle cx="160" cy="99" r="7"/><circle cx="183" cy="129" r="7"/><path d="M104 149h32"/>'],
  modding:['#62c9e8','MODDING','<path d="m93 64-48 56 48 56m54-112 48 56-48 56M135 49l-30 142"/><circle cx="120" cy="30" r="5"/>'],
  porting:['#b8a2ff','PORTING','<rect x="24" y="70" width="72" height="100" rx="12"/><rect x="144" y="70" width="72" height="100" rx="12"/><path d="M83 47h70l-15-15m15 15-15 15M157 194H87l15-15m-15 15 15 15M47 95h26M166 95h28"/>'],
  'pc-accessori':['#62c9e8','PC E ACCESSORI','<rect x="28" y="48" width="184" height="126" rx="12"/><path d="M85 202h70M120 174v28M50 145h140"/>'],
  guide:['#e8c17b','GUIDE','<path d="M120 62q-40-26-88-9v143q48-17 88 9 40-26 88-9V53q-48-17-88 9zM120 62v143M56 87h39M56 113h39M145 87h39M145 113h39"/>']
};
export const escapeXML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const weight=s=>Array.from(s).reduce((n,c)=>n+(/[MW@%]/.test(c)?0.98:/[ilI1.,:!' ]/.test(c)?0.34:0.66),0);
const width=700;
function wrap(text,size){
  let lines=[],line='';
  for(const word of text.split(/\s+/)){
    if(weight(word)*size>width){
      if(line){lines.push(line);line='';}
      for(const ch of Array.from(word)){if(line&&weight(line+ch)*size>width){lines.push(line);line='';}line+=ch;}
    }else if(!line||weight(line+' '+word)*size<=width){line+=(line?' ':'')+word;}
    else{lines.push(line);line=word;}
  }
  if(line)lines.push(line);
  return lines;
}
export function renderCover({kind,slug,title,subtitle='',category}){
  if(!Object.hasOwn(types,kind)||!Object.hasOwn(themes,category)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))throw Error('Tipo, categoria o slug non valido');
  title=String(title).trim().replace(/\s+/g,' ');subtitle=String(subtitle).trim().replace(/\s+/g,' ');
  if(!title||title.length>100||subtitle.length>100||/[\u0000-\u001f]/.test(title+subtitle))throw Error('Titolo o sottotitolo non valido: usare testi brevi');
  let size=66,lines=wrap(title,size);
  while(lines.length>3&&size>36){size-=2;lines=wrap(title,size);}
  if(lines.length>3)throw Error('Accorciare il titolo della copertina');
  let subSize=26;while(weight(subtitle)*subSize>width&&subSize>16)subSize--;
  if(weight(subtitle)*subSize>width)throw Error('Accorciare il sottotitolo');
  const [color,label,motif]=themes[category];
  const accent=kind==='highlight'?'#f0bf68':color;
  const firstY=330-(lines.length-1)*size*0.57;
  const replacements={ACCESSIBLE_TITLE:escapeXML(title),ACCENT:accent,CATEGORY:escapeXML(label),TITLE_SIZE:String(size),TITLE_LINES:lines.map((l,i)=>'<tspan x="74" y="'+Math.round(firstY+i*size*1.14)+'">'+escapeXML(l)+'</tspan>').join(''),SUBTITLE_SIZE:String(subSize),SUBTITLE:escapeXML(subtitle),MOTIF:'<g fill="none" stroke="'+accent+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">'+motif+'</g>'};
  let svg=fs.readFileSync(path.join(root,'templates/covers',types[kind]+'.svg'),'utf8').replace(/\{\{([A-Z_]+)\}\}/g,(_,key)=>{if(!Object.hasOwn(replacements,key))throw Error('Placeholder ignoto: '+key);return replacements[key];});
  if(/\{\{[A-Z_]+\}\}/.test(svg))throw Error('Placeholder residuo');
  const cover='images/covers/'+(kind==='project'?'projects':'news')+'/'+slug+'.svg';
  return {svg,cover,alt:title+(subtitle?' — '+subtitle:'')};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  const [kind,slug,title,subtitle='',category]=process.argv.slice(2);
  if(!kind||!category){console.error('Uso: node scripts/generate-cover.mjs news|project|highlight slug "Titolo" "Sottotitolo" categoria');process.exit(1);}
  const result=renderCover({kind,slug,title,subtitle,category});
  const output=path.join(root,'public',result.cover);fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,result.svg);
  console.log(JSON.stringify({cover:result.cover,coverAlt:result.alt},null,2));
}
