import Database from 'better-sqlite3';
import path from 'path';

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new Database(dbPath, { verbose: console.log });

db.exec(`
  CREATE TABLE IF NOT EXISTS interviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    interviewDate TEXT,
    respondentId TEXT,
    orgType TEXT,
    experienceYears INTEGER,
    role TEXT,
    interviewDuration INTEGER,
    w1_record TEXT,
    w2_record TEXT,
    a1_record TEXT,
    a1_indicator TEXT,
    a2_record TEXT,
    a2_indicator TEXT,
    a3_record TEXT,
    a3_indicator TEXT,
    j1_record TEXT,
    j1_indicator TEXT,
    j2_record TEXT,
    j2_indicator TEXT,
    j3_record TEXT,
    j3_indicator TEXT,
    f1_record TEXT,
    f1_indicator TEXT,
    f2_record TEXT,
    f2_indicator TEXT,
    f3_record TEXT,
    f3_indicator TEXT,
    o1_record TEXT,
    o2_record TEXT,
    o3_record TEXT,
    ajf_a_status TEXT,
    ajf_j_status TEXT,
    ajf_f_status TEXT,
    strongest_positive TEXT,
    strongest_negative TEXT,
    org_influence TEXT,
    new_indicators TEXT,
    saturation TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;
