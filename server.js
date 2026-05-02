const express = require('express');
const mongoose = require('mongoose');

const Product = require('./Product');
const User = require('./User');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/ecommerce_db')
    .then(() => console.log('Database Connected Successfully!'))
    .catch((err) => console.log('Database Connection Error: ', err));

    app.get('/', (req, res) => {
        res.send('E-commerce Server and Database are running!');
    });

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})