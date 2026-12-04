import test from 'node:test';import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {seed,labs,quoteIdent,sqlLiteral,toCSV,schema} from '../src/core.mjs';
function db(){const d=new DatabaseSync(':memory:');d.exec(seed);return d;}
for(const [topic,,sql,count] of labs.filter(l=>l[3]!==null)){test('SQL lab: '+topic,()=>{const d=db();if(topic==='VIEW'){const [create,query]=sql.split(';');d.exec(create);assert.equal(d.prepare(query).all().length,count);}else assert.equal(d.prepare(sql).all().length,count);d.close();});}
test('DDL/DML sequence',()=>{const d=db();for(const l of labs.slice(8,12))d.exec(l[2]);assert.equal(d.prepare('SELECT count(*) n FROM books').get().n,0);d.close();});
test('foreign key enforced',()=>{const d=db();assert.throws(()=>d.exec('INSERT INTO enrollments VALUES(99,1,80)'));d.close();});
test('schema introspection',()=>{const d=db();const adapter={exec(sql){const st=d.prepare(sql);const rows=st.all();return [{values:rows.map(Object.values)}];}};const tables=schema(adapter);assert.equal(tables.length,3);assert.equal(tables.find(t=>t.name==='enrollments').foreignKeys.length,2);d.close();});
test('SQL escaping',()=>{assert.equal(quoteIdent('a"b'),'"a""b"');assert.equal(sqlLiteral("O'Neil"),"'O''Neil'");});
test('CSV escaping and spreadsheet formula mitigation',()=>assert.equal(toCSV({columns:['a'],values:[['=1+2'],['x"y'],[null],[-2]]}),'"a"\r\n"\'=1+2"\r\n"x""y"\r\n""\r\n"-2"'));

test('schema retains user tables starting with sqlite followed by a letter', () => {
    const d = db();
    d.exec('CREATE TABLE sqliteXnotes(id INTEGER)');
    const adapter = {exec(sql) { return [{values: d.prepare(sql).all().map(Object.values)}]; }};
    assert.ok(schema(adapter).some(table => table.name === 'sqliteXnotes'));
    d.close();
});
