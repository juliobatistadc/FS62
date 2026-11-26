const express = require('express');
const router = require('./routes');
const app = express();
const port = 3000;

app.use(express.json());  //Inserir antes de router
app.use(router);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});