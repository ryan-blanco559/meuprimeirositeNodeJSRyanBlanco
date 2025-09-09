const express = require('express');
const paht = require('path');
const port = 3000;
const app = express();

app.get('/', (req, res) => {
  res.sendfile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log("o servidor esta funcionando na porta "+port)
});