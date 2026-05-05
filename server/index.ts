import express from 'express';
import cors from 'cors';
import db from './db';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Get all interviews
app.get('/api/interviews', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM interviews ORDER BY created_at DESC');
    const interviews = stmt.all();
    res.json(interviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch interviews' });
  }
});

// Create a new interview
app.post('/api/interviews', (req, res) => {
  try {
    const data = req.body;
    
    const stmt = db.prepare(`
      INSERT INTO interviews (
        interviewDate, respondentId, orgType, experienceYears, role, interviewDuration,
        w1_record, w2_record,
        a1_record, a1_indicator, a2_record, a2_indicator, a3_record, a3_indicator,
        j1_record, j1_indicator, j2_record, j2_indicator, j3_record, j3_indicator,
        f1_record, f1_indicator, f2_record, f2_indicator, f3_record, f3_indicator,
        o1_record, o2_record, o3_record,
        ajf_a_status, ajf_j_status, ajf_f_status,
        strongest_positive, strongest_negative, org_influence, new_indicators, saturation
      ) VALUES (
        @interviewDate, @respondentId, @orgType, @experienceYears, @role, @interviewDuration,
        @w1_record, @w2_record,
        @a1_record, @a1_indicator, @a2_record, @a2_indicator, @a3_record, @a3_indicator,
        @j1_record, @j1_indicator, @j2_record, @j2_indicator, @j3_record, @j3_indicator,
        @f1_record, @f1_indicator, @f2_record, @f2_indicator, @f3_record, @f3_indicator,
        @o1_record, @o2_record, @o3_record,
        @ajf_a_status, @ajf_j_status, @ajf_f_status,
        @strongest_positive, @strongest_negative, @org_influence, @new_indicators, @saturation
      )
    `);

    const info = stmt.run(data);
    res.status(201).json({ id: info.lastInsertRowid, ...data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create interview' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
