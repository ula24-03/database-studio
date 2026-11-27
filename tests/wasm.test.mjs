import test from 'node:test';import assert from 'node:assert/strict';import initSqlJs from 'sql.js';import {seed,schema,labs} from '../src/core.mjs';
const SQL=await initSqlJs();
test('WASM demo, schema and relations',()=>{const db=new SQL.Database();db.run(seed);assert.equal(schema(db).length,3);assert.equal(schema(db).find(t=>t.name==='enrollments').foreignKeys.length,2);assert.equal(db.exec('SELECT * FROM students')[0].values.length,4);db.close();});
test('WASM export and reopen',()=>{const db=new SQL.Database();db.run(seed);const reopened=new SQL.Database(db.export());assert.equal(reopened.exec('SELECT count(*) FROM students')[0].values[0][0],4);db.close();reopened.close();});
test('WASM statement iteration',()=>{const db=new SQL.Database();db.run(seed);let results=[];for(const st of db.iterateStatements('SELECT 1; SELECT 2;')){while(st.step())results.push(st.get()[0]);}assert.deepEqual(results,[1,2]);db.close();});
for(const [topic,,sql,count] of labs.filter(l=>l[3]!==null))test('WASM lab '+topic,()=>{const db=new SQL.Database();db.run(seed);assert.equal(db.exec(sql).at(-1).values.length,count);db.close();});
