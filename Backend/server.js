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

app.post('/community/opret/anmeldelser', (req, res) =>{
    const brugerAnmeldelserId = req.aicommunity_anmeldelser.aicommunity_anmeldelser_id
    const brugerAnmeldelsenId = req.aicommunity_anmeldelser.aicommunity_anmelder_aicommunity_anmelder_id
    const bageriID = req.aicommunity_anmeldelser.Bageri_bageri_id
    const bmoPris = req.aicommunity_anmeldelser.pris_bmo
    const osteType = req.aicommunity_anmeldelser.oste_type
    const brugerBmoScore = req.aicommunity_anmeldelser.bmo_score
    const kitScore = req.aicommunity_anmeldelser. kit_score
    const GodSmoer = req.aicommunity_anmeldelser.smoer
    const GodBolle = req.aicommunity_anmeldelser.bolle
    const GodOst = req.aicommunity_anmeldelser.ost
    const GodKaffe = req.aicommunity_anmeldelser.kaffe
    const GodSoedt = req.aicommunity_anmeldelser.soedt
    const KitPris = req.aicommunity_anmeldelser.pris_kit
    const Kommentarer = req.aicommunity_anmeldelser.kommentar

    connection.query(
        `INSERT INTO aicommunity_anmeldelser
(aicommunity_anmeldelser_id, 
 aicommunity_anmelder_aicommunity_anmelder_id,
 Bageri_bageri_id,
 pris_bmo,
 oste_type,
 bmo_score,
 kit_score,
 smoer,
 bolle,
 ost,
 kaffe,
 soedt,
 pris_kit,
 kommentar), 
 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [aicommunity_anmeldelser_id, aicommunity_anmelder_aicommunity_anmelder_id,
            Bageri_bageri_id, pris_bmo, oste_type, bmo_score, kit_score, smoer,
            bolle, ost, kaffe, soedt, pris_kit, kommentar],
        (error, results) => {
            if (error) res.send(error.message)
            res.send("Tak for din anmeldelse");
        });
});


app.get('/community/anmeldelser', (req, res) => {
    connection.query(
        `SELECT * FROM aicommunity_anmeldelser`, (error, results) => {
            res.send(results)
        });

})

app.get('/community/anmeldere/info', (req, res) =>{
    connection.query(
        `SELECT aicommunity_anmelder_navn, bageri_navn, pris_bmo, oste_type, bmo_score, kit_score, smoer, bolle, ost, kaffe, soedt, pris_kit, kommentar
         FROM aicommunity_anmeldelser
        JOIN aicommunity_anmelder
        ON aicommunity_anmeldelser.aicommunity_anmeldelser_id = aicommunity_anmelder.aicommunity_anmelder_id
        Join bageri
        ON aicommunity_anmeldelser.Bageri_bageri_id = bageri.bageri_id`,
        (error, results) => {
        res.send(results)
    });
})

app.get('/community/anmelder/', (req, res) =>{
    connection.query('SELECT * FROM aicommunity_anmelder', (error, results) =>{
        res.send(results)
    });
})

app.get('/anmelder/professionel/reviews/', (req, res) => {
    connection.query(
        `Select  
        anmelder_navn, 
        bageri_navn, 
        by_navn,
        pris_bmo, 
        oste_type, 
        bmo_score, 
        kit_score, 
        smoer, 
        bolle, 
        ost, 
        kaffe, 
        soedt, 
        pris_kit, 
        besoegsdato, 
        is_newest,
        link
    From anmeldelser
    JOIN anmelder
    ON anmeldelser.Anmelder_Anmelder_id = anmelder.anmelder_id
    Join bageri
    ON anmeldelser.Bageri_bageri_id = bageri.bageri_id
         where is_newest
         order by is_newest asc`, (error, results) =>{
            res.send(results)
        });
});



//API endpoints til radar chart (Peter):
app.get("/bagerier", (req, res) => {

    connection.query(`select bageri_id, bageri_navn
                      from bageri
                      order by bageri_navn
                          ASC`,

        (error, result) => {

            if (error !== null)
                res.status(500).send(error)

            else
                res.send(result)

        });
});


app.get('/bagerierDropdown', (req, res) => {

    const bageriID = req.query.bageriID;

    connection.query(`
        SELECT bolle, ost, smoer, kaffe, soedt
        FROM Anmeldelser
        WHERE Bageri_bageri_id = ?
        `,
        [bageriID],

        (error, result) => {

            if (error) {
                console.log(error);
                res.status(500).send("Database error");
            } else {

                res.send(result);
            }
        });
});

app.get('/bagerierDropdownCommunity', (req, res) => {

    const bageriID = req.query.bageriID;

    connection.query(`
        SELECT bolle, ost, smoer, kaffe, soedt
        FROM aicommunity_anmeldelser
        WHERE Bageri_bageri_id = ?
        `,
        [bageriID],
        (error, result) => {

            if (error) {
                console.log(error);
                res.status(500).send("Database error");
            } else {

                res.send(result);
            }
        });
});

app.get('/bagerierCommunity', (req, res) => {

    connection.query(`
                SELECT distinct bageri_navn, bageri_id
                FROM bageri
                         INNER JOIN aicommunity_anmeldelser
                                    ON bageri.bageri_id = aicommunity_anmeldelser.Bageri_bageri_id
                ORDER by bageri_navn
        `,

        (error, result) => {

            if (error) {
                console.log(error);
                res.status(500).send("Database error");
            } else {

                res.send(result);
            }
        });
});
// Endpoint til at finde alle bagerier fra A-Å.
app.get("/bagerier", (req, res) => {

    // Vi sender vores SQL-query til databasen og udspørger efter id og navn.
    connection.query(`select bageri_id, bageri_navn
                      from bageri
                      order by bageri_navn
                          ASC`,

        // Vores callback udføres, når vi modtager svar fra databasen.
        (error, result) => {

            // Hvis error ikke er null, er der opstået en fejl.
            if (error !== null)
                res.status(500).send(error)

            // Hvis der ikke er en fejl, sender vi vores data til frontenden.
            else
                res.send(result)

        });
});


// Endpoint til at finde ratings for det valgte bageri.
app.get('/bagerierDropdown', (req, res) => {

    // Vi gemmer det bageri-ID, som vi modtager fra frontenden.
    const bageriID = req.query.bageriID;

    // Vi udspørger databasen efter ratings ud fra et bageri-ID.
    connection.query(`
        SELECT bolle, ost, smoer, kaffe, soedt
        FROM Anmeldelser
        WHERE Bageri_bageri_id = ?
        `,

        // Vi indsætter vores bageri-ID i vores placeholder (?).
        // Det gør, at vi kan genbruge samme query til alle bagerier.
        [bageriID],

        // Vi modtager svaret fra databasen.
        (error, result) => {

            // Hvis der forekommer en fejl, logger vi den og sender en fejlbesked.
            if (error) {
                console.log(error);
                res.status(500).send("Database error");
            } else {

                // Hvis der ikke er en fejl, sender vi vores data til frontenden.
                res.send(result);
            }
        });
});

// Vi har kopieret vores ovenstående funktion og genbrugt det meste. Vi har udelukkende
// tilføjet et nyt endpoint og rettet vores sql query.
app.get('/bagerierDropdownCommunity', (req, res) => {

    // Vi gemmer det bageri-ID, som vi modtager fra frontenden.
    const bageriID = req.query.bageriID;

    // Vi udspørger databasen efter ratings ud fra et bageri-ID.
    connection.query(`
        SELECT bolle, ost, smoer, kaffe, soedt
        FROM aicommunity_anmeldelser
        WHERE Bageri_bageri_id = ?
        `,

        // Vi indsætter vores bageri-ID i vores placeholder (?).
        // Det gør, at vi kan genbruge samme query til alle bagerier.
        [bageriID],

        // Vi modtager svaret fra databasen.
        (error, result) => {

            // Hvis der forekommer en fejl, logger vi den og sender en fejlbesked.
            if (error) {
                console.log(error);
                res.status(500).send("Database error");
            } else {

                // Hvis der ikke er en fejl, sender vi vores data til frontenden.
                res.send(result);
            }
        });
});

// Vi har kopieret vores ovenstående funktion og genbrugt det meste. Vi har udelukkende
// tilføjet et nyt endpoint og rettet vores sql query.
app.get('/bagerierCommunity', (req, res) => {

    // Vi gemmer det bageri-ID, som vi modtager fra frontenden.
    // Vi udspørger databasen efter ratings ud fra et bageri-ID.
    connection.query(`
                SELECT distinct bageri_navn, bageri_id
                FROM bageri
                         INNER JOIN aicommunity_anmeldelser
                                    ON bageri.bageri_id = aicommunity_anmeldelser.Bageri_bageri_id
                ORDER by bageri_navn
        `,

        // Vi indsætter vores bageri-ID i vores placeholder (?).
        // Det gør, at vi kan genbruge samme query til alle bagerier.

        // Vi modtager svaret fra databasen.
        (error, result) => {

            // Hvis der forekommer en fejl, logger vi den og sender en fejlbesked.
            if (error) {
                console.log(error);
                res.status(500).send("Database error");
            } else {

                // Hvis der ikke er en fejl, sender vi vores data til frontenden.
                res.send(result);
            }
        });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});