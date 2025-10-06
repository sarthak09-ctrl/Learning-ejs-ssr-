const express = require('express');
const path = require('path');
const app = express();
const ejs = require('ejs');
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.set('view engine', 'ejs');
app.set('views', path.resolve("./views"));

// Corrected route
app.get('/test', (req, res) => {
    // Pass the userData object to the EJS template
    return res.render('home', userData);
});

const userData = {
    user: {
        name: 'Sarthak Ranawade',
        isAdmin: true,
        details: [
            'Age: 23',
            'Location: Pune',
            'Occupation: Web Developer'
        ]
    }
};

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});