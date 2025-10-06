const express = require('express');
const path = require('path');
const app = express();
const ejs = require('ejs');
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.set('view engine', 'ejs');
app.set('views',path.resolve("./views"));

app.get('/test', (req, res)=>{
    return res.render('home');
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})