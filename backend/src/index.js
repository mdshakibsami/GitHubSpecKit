const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;
const { list, create } = require('./subscriptions');

const app = express();

const PORT = process.env.PORT || 3001;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || '*';

app.use(bodyParser());
app.use(cors({ origin: FRONTEND_ORIGIN }));

app.get('/', (req, res) => {
  res.send('RSS Reader Backend');
});
app.get('/api/subscriptions', (req, res) => {
  res.json(list());
});


app.post('/api/subscriptions', (req, res) => {
  const { url } = req.body || {};
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return res.status(400).json({ error: 'url is required' });
  }
  const sub = create(url);
  res.status(201).json(sub);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`RSS Reader backend listening on port ${PORT}`);
  });
}

module.exports = app;
