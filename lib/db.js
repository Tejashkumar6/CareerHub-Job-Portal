import Database from 'better-sqlite3';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
mkdirSync(path.join(process.cwd(),'data'),{recursive:true});
const db=new Database(path.join(process.cwd(),'data','portal.db'));
db.pragma('foreign_keys = ON');
db.exec(`CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,password TEXT NOT NULL,role TEXT CHECK(role IN ('employer','applicant')) NOT NULL); CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,expires INTEGER); CREATE TABLE IF NOT EXISTS jobs(id INTEGER PRIMARY KEY,owner INTEGER REFERENCES users(id),title TEXT NOT NULL,company TEXT NOT NULL,location TEXT NOT NULL,type TEXT NOT NULL,salary TEXT,description TEXT NOT NULL); CREATE TABLE IF NOT EXISTS applications(id INTEGER PRIMARY KEY,job_id INTEGER REFERENCES jobs(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id),resume BLOB NOT NULL,filename TEXT NOT NULL,status TEXT DEFAULT 'Pending',UNIQUE(job_id,user_id));`);
export default db;
