const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Servidor rodando com sucesso na porta 3000!');
});

app.listen(PORT, () => {
  console.log(`> Servidor on-line em http://localhost:${PORT}`);
});