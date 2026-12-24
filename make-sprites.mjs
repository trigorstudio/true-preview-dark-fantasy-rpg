import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { characterSprite, treasureSprite } from './sprites.js';
const root = new URL('./', import.meta.url), data = JSON.parse(readFileSync(new URL('data.json',root)));
mkdirSync(new URL('assets/',root),{recursive:true});
for(const [index,c] of data.characters.entries()) {
 for(const [path,body] of [[c.sprite,characterSprite(c,index)],[c.treasure.sprite,treasureSprite(c.treasure)]]) {
  if(!/^assets\/[a-z0-9-]+\.svg$/.test(path)) throw Error('Chemin de sprite invalide.');
  writeFileSync(new URL(path,root),body);
 }
}
