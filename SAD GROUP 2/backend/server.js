require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const { askAI } = require('./ai');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

// DEMO STORAGE
let users = [];
let sessions = [];

// ---------- HELPERS ----------
function sign(user) {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
}

function auth(req, res, next) {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ ok: false });

  try {
    req.user = jwt.verify(h.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ ok: false });
  }
}

// ---------- AUTH ----------
app.post('/api/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  if (users.find(u => u.email === email))
    return res.json({ ok: false });

  const hash = await bcrypt.hash(password, 10);
  const user = {
    id: users.length + 1,
    name,
    email,
    password: hash,
    role: role || 'user'
  };

  users.push(user);

  res.json({
    ok: true,
    token: sign(user),
    user: { id: user.id, name, email, role: user.role }
  });
});

app.post('/api/login', async (req, res) => {
  const user = users.find(u => u.email === req.body.email);
  if (!user || !await bcrypt.compare(req.body.password, user.password))
    return res.json({ ok: false });

  res.json({
    ok: true,
    token: sign(user),
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

// ---------- SESSIONS ----------
app.post('/api/session', auth, (req, res) => {
  sessions.push({
    id: sessions.length + 1,
    user: req.user.id,
    counselor: req.body.counselor,
    date: req.body.date,
    time: req.body.time,
    reason: req.body.reason,
    status: 'Pending'
  });
  res.json({ ok: true });
});

app.get('/api/sessions', auth, (req, res) => {
  res.json(sessions);
});

app.put('/api/session/:id/status', auth, (req, res) => {
  if (req.user.role !== 'counselor')
    return res.status(403).json({ ok: false });

  const s = sessions.find(x => x.id == req.params.id);
  if (!s) return res.json({ ok: false });

  s.status = req.body.status;
  res.json({ ok: true });
});

// ---------- AI CHAT ----------
app.post('/api/ai/chat', auth, async (req, res) => {
  const result = await askAI(req.body.message || '');
  res.json(result);
});

// ---------- START ----------
app.listen(PORT, () => {
  console.log('Backend running (DEMO MODE) on port', PORT);
});
