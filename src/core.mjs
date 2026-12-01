export const seed = `PRAGMA foreign_keys=ON;
CREATE TABLE courses(id INTEGER PRIMARY KEY, title TEXT NOT NULL, credits INTEGER NOT NULL CHECK(credits>0));
CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE enrollments(student_id INTEGER REFERENCES students(id),course_id INTEGER REFERENCES courses(id),grade INTEGER CHECK(grade BETWEEN 0 AND 100),PRIMARY KEY(student_id,course_id));
INSERT INTO courses VALUES (1,'SQL Basics',4),(2,'Web Development',5),(3,'Discrete Math',3);
INSERT INTO students VALUES (1,'Ali','Samarqand'),(2,'Malika','Toshkent'),(3,'Aziza','Buxoro'),(4,'Jasur','Samarqand');
INSERT INTO enrollments VALUES (1,1,91),(1,2,84),(2,1,96),(2,3,88),(3,1,79),(4,2,93);`;
export const initialQuery='SELECT * FROM students;';
export const quoteIdent=s=>'"'+String(s).replaceAll('"','""')+'"';
export const sqlLiteral=s=>"'"+String(s).replaceAll("'","''")+"'";
export const csvCell=v=>{let s=v===null?'':v instanceof Uint8Array?'[BLOB]':String(v); if (/^[\s]*[=+@-]/.test(s) && typeof v==='string') s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
export const toCSV=r=>[r.columns,...r.values].map(row=>row.map(csvCell).join(',')).join('\r\n');
export const display=v=>v===null?'NULL':v instanceof Uint8Array?`BLOB (${v.length} bytes)`:String(v);
export const labs=[
 ['SELECT','Barcha talabalarni chiqaring.','SELECT * FROM students;',4],
 ['WHERE','Samarqandlik talabalarni toping.',"SELECT * FROM students WHERE city='Samarqand';",2],
 ['ORDER BY','Baholarni kamayish tartibida saralang.','SELECT * FROM enrollments ORDER BY grade DESC;',6],
 ['COUNT','Talabalar sonini hisoblang.','SELECT COUNT(*) AS total FROM students;',1],
 ['JOIN','Talaba, fan va bahoni birlashtiring.','SELECT s.name,c.title,e.grade FROM enrollments e JOIN students s ON s.id=e.student_id JOIN courses c ON c.id=e.course_id;',6],
 ['GROUP BY','Har bir fan uchun o‘rtacha baho.','SELECT course_id, ROUND(AVG(grade),2) AS average FROM enrollments GROUP BY course_id;',3],
 ['HAVING','O‘rtacha bahosi 85 dan yuqori fanlar.','SELECT course_id, AVG(grade) AS average FROM enrollments GROUP BY course_id HAVING AVG(grade)>85;',3],
 ['SUBQUERY','O‘rtacha bahodan yuqori natijalar.','SELECT * FROM enrollments WHERE grade>(SELECT AVG(grade) FROM enrollments);',3],
 ['CREATE TABLE','Yangi books jadvali yarating.','CREATE TABLE IF NOT EXISTS books(id INTEGER PRIMARY KEY,title TEXT NOT NULL);',null],
 ['INSERT','Books jadvaliga yozuv qo‘shing (avval CREATE laboratoriyasi).',"INSERT INTO books(title) VALUES ('SQL Handbook'); SELECT * FROM books;",null],
 ['UPDATE','Books jadvalidagi nomni o‘zgartiring.',"UPDATE books SET title='SQL Practice' WHERE id=1; SELECT * FROM books;",null],
 ['DELETE','Books jadvalidan yozuvni o‘chiring.','DELETE FROM books WHERE id=1; SELECT * FROM books;',null],
 ['VIEW','Baholar uchun view yarating.','CREATE VIEW IF NOT EXISTS high_grades AS SELECT * FROM enrollments WHERE grade>=90; SELECT * FROM high_grades;',3],
 ['INDEX','Talabalar shahri bo‘yicha indeks.','CREATE INDEX IF NOT EXISTS idx_students_city ON students(city); EXPLAIN QUERY PLAN SELECT * FROM students WHERE city=\'Samarqand\';',null],
 ['CTE','CTE orqali a’lo baholar.','WITH good AS (SELECT * FROM enrollments WHERE grade>=90) SELECT * FROM good;',3],
 ['WINDOW','Baholar reytingini hisoblang.','SELECT student_id,grade,RANK() OVER(ORDER BY grade DESC) AS ranking FROM enrollments;',6],
];
export function schema(db){const tables=db.exec("SELECT name,type,sql FROM sqlite_schema WHERE type IN ('table','view') AND name NOT GLOB 'sqlite_*' ORDER BY name")[0]?.values||[];return tables.map(([name,type,ddl])=>({name,type,ddl,columns:(db.exec(`PRAGMA table_info(${sqlLiteral(name)})`)[0]?.values||[]).map(([cid,name,type,notnull,dflt,pk])=>({name,type,notnull,pk})),foreignKeys:(db.exec(`PRAGMA foreign_key_list(${sqlLiteral(name)})`)[0]?.values||[]).map(([id,seq,table,from,to])=>({id,seq,table,from,to}))}));}
