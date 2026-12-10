const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
console.log("Bruger:", process.env.DB_USER);
console.log("Adgangskode fundet:", !!process.env.DB_PASSWORD);
const express = require('express');
const cors = require('cors');
const db = require('mysql2');


const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

function tailoredSorting (input) 
 {
    if (input === 0) { return 0.5;}
    else if (input === 1) { return 0.6;}
    else if (input === 2) { return 0.9;}
    else if (input === 3) {return 1.1;}
    else if (input === 4) {return 1.3;}
    else if (input === 5) {return 1.5;}
 }


const placeholder_BMO = 4;
const ostepower = 3;
const brødpower = 3;
const kaffepower = 3;
const smørpower = 3;    
const sødpower = 3; 


const connection = db.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});




app.get('/specialister/bolleReviews', (req, res) => {

    const allowedSorting= ["ost","kaffe","soedt","bolle","smoer"]
    const ostInput = tailoredSorting(Number(req.query.ost ?? 3))
    const bolleInput = tailoredSorting(Number(req.query.bolle ?? 3))
    const kaffeInput = tailoredSorting(Number (req.query.kaffe ?? 3))
    const smoerInput = tailoredSorting(Number (req.query.smoer ?? 3))
    const soedtInput = tailoredSorting(Number (req.query.soedt ?? 3))

    const tailoredTotal = ostInput + bolleInput +kaffeInput +smoerInput +soedtInput;

    const sql = `SELECT *,
                ((ost * ? + bolle * ? + kaffe * ? + smoer * ? + soedt * ?) /?) AS tailoredScore
                FROM ANMELDELSER
                ORDER BY (bmo_score * 2 + tailoredScore) DESC
                `;
   
    const inputValues = [ostInput,bolleInput,kaffeInput,smoerInput,soedtInput,tailoredTotal]

    
    
    connection.query(sql, inputValues, (error, results) => {
      if (error) {
            return res.status(500).send(error.message);
        }
      
        res.json(results);
    });
    

});

    app.get('/specialister/bageri', (req, res) => {
    

    connection.query("SELECT BAGERI_NAVN FROM BAGERI", (error, results) => {
      if (error) {
            return res.status(500).send(error.message);
        }

        res.json(results);
    });
   });
    
    
    app.get('/specialister/anmelder', (req, res) => {
    

    connection.query("SELECT * FROM ANMELDER", (error, results) => {
      if (error) {
            return res.status(500).send(error.message);
        }

        res.json(results);
    });
   });




app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});