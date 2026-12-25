'use strict';
const fs=require('fs');const path=require('path');
const root=__dirname;const out=path.join(root,'www');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const allowed=['index.html','catalogue.json','manifest.webmanifest','sw.js','robots.txt','icon-192.png','icon-512.png','icon-maskable-512.png'];
for(const name of allowed){const src=path.join(root,name);if(fs.existsSync(src))fs.copyFileSync(src,path.join(out,name));}
console.log('ZUNORO web build created in ./www');
