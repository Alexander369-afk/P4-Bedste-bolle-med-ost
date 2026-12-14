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

const connection = db.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});


const vaegte = [0.5, 0.6, 0.9, 1.1, 1.3, 1.5];
    function tailoredSorting (input) {
        return vaegte[input] ?? vaegte[3];
}


function rund(tal) {
    return Math.floor(tal * 10 + 0.5 + 1e-9) / 10;
}

function beregnBmo(bolle, ost, smoer) {
    const gennemsnit = (3 * bolle + 2 * ost + 1 * smoer) / 6;

    const strafpoint = (Math.max(bolle, ost, smoer) - Math.min(bolle, ost, smoer)) / 12;

    return {score: rund(gennemsnit - strafpoint), gennemsnit, strafpoint};
}

function beregnKit(bolle, ost, soedt, smoer, kaffe) {
    const alle = [bolle, ost, soedt, smoer, kaffe];

    const gennemsnit = (3 * bolle + 2 * ost + 2 * soedt + 1 * smoer + 1 * kaffe) / 9;
    const strafpoint = (Math.max(...alle) - Math.min(...alle)) / 18;

    return { score: rund(gennemsnit - strafpoint), gennemsnit, strafpoint };
}

const tilTalEllerNull = v => (v === '' || v == null) ? null : Number(v);

const gyldigKarakter = k => Number.isFinite(k) &&
    k >= 1 && k <= 6 &&
    Number.isInteger(k * 2);


app.get('/specialister/bolleReviews', (req, res) => {

    const ostInput = tailoredSorting(Number(req.query.ost ?? 3))
    const bolleInput = tailoredSorting(Number(req.query.bolle ?? 3))
    const kaffeInput = tailoredSorting(Number(req.query.kaffe ?? 3))
    const smoerInput = tailoredSorting(Number(req.query.smoer ?? 3))
    const soedtInput = tailoredSorting(Number(req.query.soedt ?? 3))

    const tailoredTotal = ostInput + bolleInput + kaffeInput + smoerInput + soedtInput;

    const sql = `SELECT a.*, b.bageri_navn, b.bageri_by,
                        ((a.ost * ? + a.bolle * ? + a.kaffe * ? + a.smoer * ? + a.soedt * ?) / ?) AS tailoredScore
                 FROM Anmeldelser a
                          JOIN Bageri AS b
                               ON a.Bageri_bageri_id = b.bageri_id
                 ORDER BY (a.bmo_score * 2 + tailoredScore) DESC
    `;

    const inputValues = [ostInput, bolleInput, kaffeInput, smoerInput, soedtInput, tailoredTotal]


    connection.query(sql, inputValues, (error, results) => {
        if (error) {
            console.error(error);
            return res.status(500).send(error.message);
        }
        res.json(results);
    });
});


app.get('/specialister/bageri', (req, res) => {
        connection.query(
    "SELECT bageri_navn, bageri_id, bageri_by FROM Bageri ORDER BY bageri_navn",

            (error, results) => {
                if (error) {
                    console.error(error);
                    return res.status(500).send(error.message);
                }
                res.json(results);
            });
    });


    app.get('/specialister/anmelder', (req, res) => {


        connection.query("SELECT * FROM Anmelder", (error, results) => {
            if (error) {
                console.error(error);
                return res.status(500).send(error.message);
            }

            res.json(results);
        });
    });

    app.get('/anmeldelser/tabel', (req, res) => {
        const type = req.query.type === 'kit' ? 'kit' : 'bmo';

        const kolonner = type === 'kit'
            ? 'a.kit_score, a.bolle, a.ost, a.smoer, a.kaffe, a.soedt'
            : 'a.bmo_score, a.bolle, a.ost, a.smoer';

        const sql = `
            SELECT b.bageri_navn, b.bageri_by, ${kolonner}
            FROM Anmeldelser AS a
            JOIN Bageri AS b
                ON a.Bageri_bageri_id = b.bageri_id
            ORDER BY a.${type}_score DESC, b.bageri_navn`;


        connection.query(sql, (error, results) => {
            if (error) {
                console.error(error);
                return res.status(500).send(error.message);
            }
            res.json(results);
        });
    });


    app.post('/community/opret/anmeldelser', (req, res) => {
        const b = req.body;

        const bageriID = Number(b.bageri_id);
        const bolle = Number(b.bolle);
        const ost = Number(b.ost);
        const smoer = Number(b.smoer);

        const kaffe = tilTalEllerNull(b.kaffe);
        const soedt = tilTalEllerNull(b.soedt);
        const prisKit = tilTalEllerNull(b.prisKit);
        const prisBmo = tilTalEllerNull(b.prisBmo);

        const osteType = String(b.oste_type ?? '').trim().slice(0, 45) || null;
        const kommentar = String(b.kommentar ?? '').trim().slice(0, 500) || null;



        if (!Number.isInteger(bageriID) || bageriID < 1) {
            return res.status(400).json({fejl: 'Vælg et bageri.'});
        }

        if (![bolle, ost, smoer].every(gyldigKarakter)) {
            return res.status(400).json({fejl: 'Bolle, ost og smør skal være mellem 1 og 6 (hele eller halve point):'});
        }

        const ifKit = kaffe !== null || soedt !== null;

        if (ifKit && !(gyldigKarakter(kaffe) && gyldigKarakter(soedt))) {
            return res.status(400).json({fejl: "For at få en KIT-score skal både kaffe og sødt udfyldes (1-6)."});
        }

        if (
            (prisBmo !== null && !Number.isFinite(prisBmo)) ||
            (prisKit !== null && !Number.isFinite(prisKit))) {
            return res.status(400).json({fejl: 'Prisen skal være et tal.'});
        }


        const bmoScore = beregnBmo(bolle, ost, smoer).score;

        const kitScore = ifKit
            ? beregnKit(bolle, ost, soedt, smoer, kaffe).score
            : null;


        const sql =
            `INSERT INTO aicommunity_anmeldelser
             (aicommunity_anmelder_aicommunity_anmelder_id,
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
              kommentar,
              besoegsdato)

             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURDATE())`;

        const input =
            [null, bageriID, prisBmo, osteType, bmoScore, kitScore, smoer,
                bolle, ost, kaffe, soedt, prisKit, kommentar];


        connection.query(sql, input, (error, results) => {
            if (error) {
                console.error('Kunne ikke gemme anmeldelsen.', error);

                return res.status(500).json({
                    fejl: error.message
                });
            }
            res.status(201).json({
                id: results.insertId,
                bmo_score: bmoScore,
                kit_score: kitScore
            });
        });
    });


        app.get('/community/anmeldelser', (req, res) => {
            const sql =
                `SELECT c.*, bageri_navn, bageri_by
                 FROM aicommunity_anmeldelser AS c
                          JOIN Bageri AS b
                               ON c.Bageri_bageri_id = b.bageri_id
                 ORDER BY c.aicommunity_anmeldelser_id DESC
                 LIMIT 50`;


            connection.query(sql, (error, results) => {
                if (error) {
                    console.error(error);
                    return res.status(500).json({fejl: "Kunne ikke hente anmeldelser."});
                }
                res.json(results);
            });
        });


        app.get('/community/anmelder/', (req, res) => {
            connection.query('SELECT * FROM aicommunity_anmelder', (error, results) => {
                if (error) {
                    console.error(error);
                    return res.status(500).send(error.message);
                }
                res.send(results)
            });
        });


        app.get('/community/anmeldere/info', (req, res) => {
            const sql =
                `SELECT a.*, c.aicommunity_anmelder_id, b.bageri_navn, b.bageri_by
                 FROM aicommunity_anmeldelser AS a
                          JOIN aicommunity_anmelder AS c
                               ON a.aicommunity_anmelder_aicommunity_anmelder_id = c.aicommunity_anmelder_id
                JOIN Bageri AS b 
                    ON a.Bageri_bageri_id = b.bageri_id
                ORDER BY a.aicommunity_anmeldelser_id DESC`;

                connection.query(sql, (error, results) => {
                    if (error) {
                        console.error(error);
                        return res.status(500).send(error.message);
                    }
                    res.send(results)
                });
        });

        app.get('/anmelder/professionel/reviews/', (req, res) => {
            const sql =
                `Select anmelder_navn,
                        bageri_navn,
                        bageri_by,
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
                 order by is_newest asc`;

                connection.query(sql, (error, results) => {
                    if (error) {
                        console.error(error);
                        return res.status(500).json({ fejl: error.message});
                    }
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

            const bageriID = req.query.bageri_id;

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
            const bageriID = req.query.bageri_id;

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
            const bageriID = req.query.bageri_id;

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
