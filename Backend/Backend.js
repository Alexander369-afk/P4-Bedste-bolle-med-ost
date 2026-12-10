
import "dotenv/config";
import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "bmo"
});

connection.connect((error) => {
    if (error) {
        console.log("Database connection failed:", error.message);
        return;
    }
    console.log("Connected to BMO database");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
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
