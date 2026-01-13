const express = require('express');
const router = require('./routes/userroute');
const userroute = require('./routes/userroute');
const db = require('./db/connect');

db();

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static('css'));
app.use(express.json());
app.use('/', userroute);


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});