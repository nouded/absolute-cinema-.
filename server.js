import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000; // Final production port

app.use(cors());
app.use(express.json());

app.post('/api/convert', (req, res) => {
  const { event_type, language } = req.body;
  // Sanitize inputs slightly
  const safeEventType = event_type ? event_type.replace(/[^a-z0-9_]/gi, '') : 'unknown';
  const safeLanguage = language ? language.replace(/[^a-z0-9_-]/gi, '') : 'unknown';
  
  const sql = `INSERT INTO conversions (event_type, language) VALUES ('${safeEventType}', '${safeLanguage}')`;
  
  exec(`team-db "${sql}"`, (error, stdout, stderr) => {
    if (error) {
      console.error(`exec error: ${error}`);
      return res.status(500).json({ error: 'Failed to log conversion' });
    }
    res.json({ message: 'Conversion logged successfully' });
  });
});

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'dist')));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on port ${port}`);
});
