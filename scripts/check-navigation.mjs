import assert from 'node:assert/strict';
import {activeSection} from '../src/lib/navigation.mjs';
for(const base of ['/', '/switch2scene', '/switch2scene/']){
  const prefix=base.replace(/\/$/,'');
  for(const [path,expected] of [
    ['', 'home'], ['/', 'home'], ['/news','news'], ['/news/','news'],
    ['/news/hpak-e-nuovi-homebrew/','news'], ['/progetti/','progetti'],
    ['/progetti/nx2-flow/','progetti'], ['/categoria/jailbreak/','categoria/jailbreak'],
    ['/categoria/loaders/','categoria/loaders'], ['/categoria/homebrew/','categoria/homebrew'],
    ['/categoria/emulatori/','categoria/emulatori'], ['/categoria/modding/','categoria/modding'],
    ['/categoria/porting/','categoria/porting'], ['/categoria/pc-accessori/','categoria/pc-accessori'],
    ['/categoria/guide/','categoria/guide'], ['/stato/','categoria/jailbreak'],
    ['/cerca/','cerca'], ['/404.html',null], ['/newsroom/',null],
  ]) assert.equal(activeSection(prefix+path,base),expected,base+' '+path);
}
assert.equal(activeSection('/switch2scene-other/news/','/switch2scene/'),null);
console.log('Navigation route checks OK.');
