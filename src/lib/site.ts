import projectsData from '../data/projects.json';
import scene from '../data/scene.json';
export const categories = [
  {slug:'jailbreak', name:'Jailbreak', description:'Exploit, firmware e ambienti homebrew.'},
  {slug:'loaders', name:'Game loader', description:'Launcher, runtime e compatibilità.'},
  {slug:'homebrew', name:'Homebrew', description:'Applicazioni e strumenti per la console.'},
  {slug:'emulatori', name:'Emulatori', description:'Emulatori eseguiti sulla console Nintendo Switch 2.'},
  {slug:'modding', name:'Modding', description:'LayeredFS, mod e patch.'},
  {slug:'porting', name:'Porting e ricompilazioni', description:'Giochi portati nativamente su Switch 2, ricompilazioni e runtime dedicati.'},
  {slug:'pc-accessori', name:'PC e accessori', description:'Controller, software per PC e mobile, accessori e strumenti esterni alla console.'},
  {slug:'guide', name:'Guide', description:'Approfondimenti e consigli di sicurezza.'}
];
export type Category = typeof categories[number];
export type Cover = {cover?:string;coverAlt?:string;coverSource?:string;coverCredit?:string};
export const projects = projectsData as (typeof projectsData[number] & Cover)[];
export { scene };
export function url(path='') {
  return import.meta.env.BASE_URL.replace(/\/$/,'') + '/' + path.replace(/^\//,'').replace(/\/$/,'') + (path && !path.includes('.') ? '/' : '');
}
export function formatDate(date:string) {
  return new Intl.DateTimeFormat('it-IT',{dateStyle:'long',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
}
export function categoryName(slug:string) { return categories.find(c=>c.slug===slug)?.name ?? slug; }
export type Article = { frontmatter:{slug:string;title:string;description:string;date:string;category:string;projects?:string[];sources:string[];featured?:boolean;draft?:boolean} & Cover; Content:any };
const modules = import.meta.glob('../content/news/*.md',{eager:true}) as Record<string,Article>;
export const news = Object.values(modules).filter(a=>!a.frontmatter.draft).sort((a,b)=>b.frontmatter.date.localeCompare(a.frontmatter.date)||a.frontmatter.slug.localeCompare(b.frontmatter.slug));
export const secondaryCategories = new Set(['porting','pc-accessori']);
export const sceneNews = news.filter(a=>!secondaryCategories.has(a.frontmatter.category));
export const articleUrl = (a:Article)=>url('news/'+a.frontmatter.slug);
export const projectUrl = (slug:string)=>url('progetti/'+slug);
