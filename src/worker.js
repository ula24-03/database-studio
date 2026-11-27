// Separate worker keeps long-running queries off the UI thread.
importScripts('../vendor/sql-wasm.js');
let SQL,db;
const MAX=2000;
const seedDB=async(bytes,seed)=>{SQL ||= await initSqlJs({locateFile:f=>'../vendor/'+f});const next=new SQL.Database(bytes?new Uint8Array(bytes):undefined);try{next.run('PRAGMA foreign_keys=ON');if(seed)next.run(seed);next.exec('PRAGMA schema_version');}catch(e){next.close();throw e;}db?.close();db=next;};
onmessage=async({data:{id,action,args}})=>{try{let result;
 if(action==='init'){await seedDB(args.bytes,args.seed);result=true;}
 else if(action==='run'){const sets=[];let truncated=false;for(const st of db.iterateStatements(args.sql)){const columns=st.getColumnNames(),values=[];let count=0;while(st.step()){if(count++<MAX)values.push(st.get());else truncated=true;}if(columns.length)sets.push({columns,values,count});if(sets.length>20)throw Error('At most 20 result sets per query.');}result={sets,changes:db.getRowsModified(),truncated};}
 else if(action==='schema'){const {schema}=await import('./core.mjs');result=schema(db);}
 else if(action==='export'){result=db.export();db.run('PRAGMA foreign_keys=ON');}
 else throw Error('Unknown operation');postMessage({id,result});
 }catch(e){postMessage({id,error:String(e.message||e)});}};
