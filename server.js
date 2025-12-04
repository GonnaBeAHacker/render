const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static('.'));

if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

app.post('/login', (req, res) => {
  res.send("Logged in (dummy login).");
});

app.post('/api/save-data', (req, res) => {
  const { image, location } = req.body;

  const filename = `capture_${Date.now()}.png`;
  const filepath = path.join('uploads', filename);

  const base64Data = image.replace(/^data:image\/png;base64,/, "");

  fs.writeFile(filepath, base64Data, 'base64', (err) => {
    if (err) return res.status(500).json({ success: false });

    fs.appendFileSync("logs.txt", JSON.stringify({ file: filename, location }) + "\n");

    res.json({ success: true, file: filename });
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
