const express = require('express');
const { testConnection } = require("./sequelize");
const router = require("./routes/routes");
const cors = require("cors");
require("./models/relations");

const app = express();
const port = 3000;

testConnection();

app.use(express.json());
app.use(cors());
app.use(router);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});