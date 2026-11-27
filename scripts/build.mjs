import {mkdir,cp,rm,copyFile,access} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..'),out=resolve(root,'dist');
await access(resolve(root,'node_modules/sql.js/dist/sql-wasm.wasm'));
await rm(out,{recursive:true,force:true});await mkdir(resolve(out,'vendor'),{recursive:true});
for(const item of ['index.html','assets','src'])await cp(resolve(root,item),resolve(out,item),{recursive:true});
for(const item of ['sql-wasm.js','sql-wasm.wasm'])await copyFile(resolve(root,'node_modules/sql.js/dist',item),resolve(out,'vendor',item));
await copyFile(resolve(root,'node_modules/sql.js/LICENSE'),resolve(out,'vendor/LICENSE'));
console.log('Built dist/ with local SQLite WebAssembly.');
