const express = require('express');
const app = express();
app.use(express.json());

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw_iPL2h6ZwD1tJyyc4T646mCJaW1hl4Gyk6cSjzuhCV7zN8txaoSqn8n4oDL372UZvDA/exec';

app.post('/leads', async (req, res) => {
  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
      redirect: 'follow'
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/', (req, res) => res.json({ status: 'ok', message: 'Relay is running' }));
app.listen(3000, () => console.log('Running'));
