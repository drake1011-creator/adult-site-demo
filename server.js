// Simple Express server with server-side age verification and demo subscription endpoint
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static site (the demo template) from parent folder
app.use('/', express.static(path.join(__dirname, '..')));

// Server-side age verification endpoint (POST /verify-age)
// Expects body { birthdate: 'YYYY-MM-DD' }
app.post('/verify-age', (req, res) => {
  const birthdate = req.body.birthdate || req.body.bdate || req.body.dob;
  if(!birthdate) return res.status(400).json({ ok:false, message:'missing birthdate' });
  const birth = new Date(birthdate);
  if(isNaN(birth)) return res.status(400).json({ ok:false, message:'invalid birthdate' });
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  if(age >= 18){
    // Set secure-ish cookie (demo). In production set secure, httpOnly, sameSite and use HTTPS
    res.cookie('age_verified', '1', { maxAge: 1000*60*60*24*30, httpOnly: false });
    return res.json({ ok:true, message:'verified' });
  } else {
    return res.status(403).json({ ok:false, message:'underage' });
  }
});

// Demo subscription endpoint - saves to a local file (for demo only)
app.post('/subscribe', (req, res) => {
  const email = (req.body.email || '').trim();
  if(!email) return res.status(400).json({ ok:false, message:'missing email' });
  const line = `${new Date().toISOString()}\t${email}\n`;
  fs.appendFile(path.join(__dirname, 'subscribers.txt'), line, err => {
    if(err) return res.status(500).json({ ok:false, message:'failed to save' });
    return res.json({ ok:true, message:'subscribed' });
  });
});

// Demo contact endpoint - saves messages locally
app.post('/contact', (req, res) => {
  const name = req.body.name || '';
  const email = req.body.email || '';
  const message = req.body.message || '';
  if(!email || !message) return res.status(400).json({ ok:false, message:'missing fields' });
  const entry = { ts: new Date().toISOString(), name, email, message };
  fs.appendFile(path.join(__dirname, 'messages.json'), JSON.stringify(entry) + '\n', err => {
    if(err) return res.status(500).json({ ok:false, message:'failed to save' });
    return res.json({ ok:true, message:'received' });
  });
});

app.listen(PORT, () => {
  console.log('Server running on port', PORT);
  console.log('Open http://localhost:' + PORT + '/index.html');
});
