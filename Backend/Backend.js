const express = require('express');
const cors = require('cors');
const db = require('mysql2');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());


const connection = db.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

connection.connect(function (err) {
        console.log(err);
    })

app.listen(3000, () => {
    console.log(`Server is running on port 3000`);
})

module.exports = connection;