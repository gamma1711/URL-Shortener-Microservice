require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const dns = require("dns");

// Basic Configuration
const port = process.env.PORT || 3000;

let urls = [];

app.use(cors());

app.use('/public', express.static(`${process.cwd()}/public`));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.get('/api/hello', function (req, res) {
  res.json({ greeting: 'hello API' });
});

app.post("/api/shorturl", (req, res) => {
  const { url } = req.body;

  try {
    const hostname = new URL(url).hostname;
    dns.lookup(hostname, (err) => {
      if (err) return res.json({ "error": "invalid url" });

      const shortId = urls.length + 1;
      urls.push({ original_url: url, short_url: shortId });

      res.json({
        original_url: url,
        short_url: shortId
      });
    });
  } catch {
    res.json({ error: 'invalid url' });
  }
});

app.get("/api/shorturl/:short_url", (req, res) => {
  const shortId = parseInt(req.params.short_url);
  const entry = urls.find(u => u.short_url === shortId);

  if (!entry) {
    return res.json({ error: 'No short URL found' });
  }

  res.redirect(entry.original_url);
});

app.listen(port, function () {
  console.log(`Listening on port ${port}`);
});
