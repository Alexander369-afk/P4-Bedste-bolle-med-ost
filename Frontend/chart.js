// ==================================================
// HENTNING AF BAGERIER TIL BEGGE DROPDOWN-MENUER
// ==================================================

// Funktion til at hente bagerier til begge dropdown-menuer.
function extractData() {

    // Vi sender en GET-request for at hente alle vores bagerier.
    fetch("http://localhost:3000/bagerier")

        // Vi omdanner vores JSON-data til JavaScript-data.
        .then(response => response.json())

        // Vi modtager vores data som et array med objekter.
        .then(bmo => {

            // Vi gennemgår hvert enkelt bageri i vores array.
            bmo.forEach(bageri => {

                // Vi opretter et option-element til hvert bageri.
                let bageriOption = document.createElement("option");

                // Navnet på bageriet er det, brugeren ser.
                bageriOption.textContent = bageri.bageri_navn;

                // Vi giver hvert option-element bageriets ID som value.
                bageriOption.value = bageri.bageri_id;

                // Vi tilføjer bageriet til vores officielle dropdown-menu.
                valgAfBageri.appendChild(bageriOption);
            });

            // Vi logger vores bagerier for at kontrollere vores data.
            console.log(bmo);
        });


    // Vi henter kun de bagerier, som har community-anmeldelser.
    fetch("http://localhost:3000/bagerierCommunity")

        // Vi omdanner vores JSON-data til JavaScript-data.
        .then(response => response.json())

        // Vi modtager vores data som et array med objekter.
        .then(bmo => {

            // Vi gennemgår hvert enkelt community-bageri.
            bmo.forEach(bageri => {

                // Vi opretter et option-element til hvert bageri.
                let bageriOption2 = document.createElement("option");

                // Vi viser bageriets navn i dropdown-menuen.
                bageriOption2.textContent = bageri.bageri_navn;

                // Vi bruger bageriets ID til senere at hente ratings.
                bageriOption2.value = bageri.bageri_id;

                // Vi tilføjer bageriet til vores community-dropdown.
                valgAfBageri2.appendChild(bageriOption2);
            });

            // Vi kontrollerer vores community-data i konsollen.
            console.log(bmo);
        });

}


// Vi refererer til vores to dropdown-menuer i HTML.
const valgAfBageri = document.querySelector("#bageriNavn");
const valgAfBageri2 = document.querySelector("#bageriNavnAI");

// Vi kalder funktionen én gang, så begge dropdown-menuer bliver udfyldt.
extractData();


// ==================================================
// HENTNING AF OFFICIELLE BMO-ANMELDELSER
// ==================================================

// Vi lytter efter ændringer i vores officielle dropdown-menu.
valgAfBageri.addEventListener("change", buttonFunction);

// Funktionen bliver kaldt, når brugeren vælger et bageri.
function buttonFunction() {

    // Vi gemmer ID'et på det bageri, brugeren har valgt.
    let bageriId = valgAfBageri.value;

    // Vi kontrollerer, hvilket bageri brugeren har valgt.
    console.log("Valgt bageri:", bageriId);

    // Vi sender det valgte bageri-ID til vores backend.
    // Vi bruger en template literal, så værdien bliver dynamisk.
    fetch(`http://localhost:3000/bagerierDropdown?bageriID=${bageriId}`)

        .then(response => {

            // Vi undersøger, om vi har modtaget et succesfuldt HTTP-svar.
            if (!response.ok) {
                throw new Error("Kunne ikke hente ratings");
            }

            // Vi omdanner vores JSON-data til JavaScript-data.
            return response.json();
        })

        // Vi modtager vores anmeldelser fra backenden.
        .then(bmo => {

            console.log("Data fra backend:", bmo);

            // Hvis vores array er tomt, viser vi midlertidige testværdier.
            if (bmo.length === 0) {
                bmoChart.data.datasets[0].data = [1, 2, 3, 4, 5];
                bmoChart.update();

                // Vi stopper vores callback, så vi ikke arbejder med et tomt array.
                return;
            }

            // Vi opretter et array med ratings fra det første objekt.
            // Number() sikrer, at vores værdier bliver behandlet som tal.
            let ratings = [
                Number(bmo[0].bolle),
                Number(bmo[0].smoer),
                Number(bmo[0].ost),
                Number(bmo[0].kaffe),
                Number(bmo[0].soedt)
            ];

            // Vi kontrollerer de ratings, vi har hentet.
            console.log("Nye ratings:", ratings);

            // Vi erstatter vores eksisterende chart-data med de nye ratings.
            bmoChart.data.datasets[0].data = ratings;

            // Vi opdaterer vores chart, så de nye ratings bliver vist.
            bmoChart.update();

            console.log("Chart opdateret:", bmoChart.data.datasets[0].data);
        })

        // Hvis der opstår en fejl, logger vi den i konsollen.
        .catch(error => {
            console.error(error);
        });
}


// ==================================================
// RADAR CHART - OFFICIELLE BMO-ANMELDELSER
// ==================================================

// Vi refererer til vores canvas-element i HTML.
const bmoRadar = document.querySelector("#bmoRadar");

// Vi opretter vores første chart ved hjælp af Chart.js.
const bmoChart = new Chart(bmoRadar, {

    // Vi vælger radar som vores chart-type.
    type: "radar",

    data: {

        // Vi definerer de fem kategorier, vi vil visualisere.
        labels: ["Bolle", "Smør", "Ost", "Kaffe", "Sødt"],

        datasets: [{

            // Vi giver vores datasæt et navn.
            label: "Officielle BMO-anmeldelser",

            // Midlertidige testværdier, indtil brugeren vælger et bageri.
            data: [4.8, 4.5, 5.1, 4.3, 4.7],

            // Vi definerer farven på området inde i vores chart.
            backgroundColor: "rgba(230, 126, 34, 0.2)",

            // Vi definerer farven og tykkelsen på vores kant.
            borderColor: "rgb(230, 126, 34)",
            borderWidth: 2
        }]
    },

    // Vi definerer indstillingerne for vores chart.
    options: {
        scales: {

            // r refererer til vores radiale skala.
            r: {

                // Vi definerer vores skala fra 0-7.
                min: 0,
                max: 7,

                // Vi viser skalaen med intervaller på 1.
                ticks: {
                    stepSize: 1
                }
            }
        }
    }
});


// ==================================================
// RADAR CHART - AI-COMMUNITY-ANMELDELSER
// ==================================================

// Vi refererer til vores andet canvas-element i HTML.
const bmoRadar2 = document.querySelector("#bmoRadarAI");

// Vi opretter vores andet radar chart ved hjælp af Chart.js.
const bmoChart2 = new Chart(bmoRadar2, {

    // Vi bruger samme chart-type som vores officielle anmeldelser.
    type: "radar",

    data: {

        // Vi bruger de samme kategorier, så graferne kan sammenlignes.
        labels: ["Bolle", "Smør", "Ost", "Kaffe", "Sødt"],

        datasets: [{

            // Vi giver vores community-datasæt et navn.
            label: "AI-Community BMO-anmeldelser",

            // Midlertidige testværdier til vores community-chart.
            data: [3.2, 4.1, 2.6, 4.5, 3.9],

            // Vi definerer udseendet på vores community-chart.
            backgroundColor: "lightgrey",
            borderColor: "rgb(230, 126, 34)",
            borderWidth: 2
        }]
    },

    // Vi bruger samme skala, så vi kan sammenligne vores to charts.
    options: {
        scales: {
            r: {
                min: 0,
                max: 7,
                ticks: {
                    stepSize: 1
                }
            }
        }
    }
});


// Vi overskriver midlertidigt vores første charts startværdier.
bmoChart.data.datasets[0].data = [1, 2, 3, 4, 5];

// Vi opdaterer vores første chart med testværdierne.
bmoChart.update();


// ==================================================
// HENTNING AF AI-COMMUNITY-ANMELDELSER
// ==================================================

// Vi lytter efter ændringer i vores community-dropdown.
// Vi bruger en separat funktion, så vores charts fungerer uafhængigt.
valgAfBageri2.addEventListener("change", buttonFunction2);

// Funktionen bliver kaldt, når brugeren vælger et community-bageri.
function buttonFunction2() {

    // Vi gemmer ID'et på det valgte community-bageri.
    let bageriId2 = valgAfBageri2.value;

    // Vi kontrollerer, hvilket bageri brugeren har valgt.
    console.log("valgt bageri:", bageriId2);

    // Vi sender det valgte bageri-ID til vores community-endpoint.
    // Vi bruger en template literal, så værdien bliver dynamisk.
    fetch(`http://localhost:3000/bagerierDropdownCommunity?bageriID=${bageriId2}`)

        .then(response => {

            // Vi undersøger, om vi har modtaget et succesfuldt HTTP-svar.
            if (!response.ok) {
                throw new Error("Kunne ikke hente ratings");
            }

            // Vi omdanner vores JSON-data til JavaScript-data.
            return response.json();
        })

        // Vi modtager vores community-anmeldelser fra backenden.
        .then(bmo => {

            // Vi kontrollerer vores data fra backenden.
            console.log("Data fra backend:", bmo);

            // Hvis vores array er tomt, viser vi midlertidige testværdier.
            if (bmo.length === 0) {
                bmoChart2.data.datasets[0].data = [1, 2, 3, 4, 5];
                bmoChart2.update();

                // Vi stopper vores callback, så vi ikke arbejder med et tomt array.
                return;
            }

            // Vi opretter et array med ratings fra det første objekt.
            // Number() sikrer, at vores værdier bliver behandlet som tal.
            let ratings = [
                Number(bmo[0].bolle),
                Number(bmo[0].smoer),
                Number(bmo[0].ost),
                Number(bmo[0].kaffe),
                Number(bmo[0].soedt)
            ];

            // Vi kontrollerer de nye community-ratings.
            console.log("Nye ratings:", ratings);

            // Vi erstatter vores eksisterende community-data med de nye ratings.
            bmoChart2.data.datasets[0].data = ratings;

            // Vi opdaterer kun vores community-chart.
            bmoChart2.update();

            console.log("Chart opdateret:", bmoChart2.data.datasets[0].data);
        })

        // Hvis der opstår en fejl, logger vi den i konsollen.
        .catch(error => {
            console.error(error);
        });
}

const ctx = document.querySelector("#priorityRadar");
const commitBtn = document.querySelector("#commitBtn");

let ost = 3;
let bolle = 3;
let kaffe = 3;
let smoer = 3;
let soedt = 3;


const priorityChart = new Chart(ctx, {
    type: "radar",
    data: {
        labels: ["Ost", "Bolle", "Kaffe", "Smør", "Sødt"],
        datasets: [{
            label: "Din BMO-prioritering",
            data: [3, 3, 3, 3, 3],
            backgroundColor: "rgba(196, 138, 90, 0.25)",
            borderColor: "rgb(196, 138, 90)",
            borderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 9

        }]
    },
    // ai start
    options: {
        scales: {
            r: {
                min: 1,
                max: 5,
                ticks: {
                    stepSize: 1
                }
            }
        },
        plugins: {
            legend: {
                display: false
            },
          dragData: { 
                round: 0,
                showTooltip: true,
                onDragEnd: (event, datasetIndex, index, value) => {
                        // ai slut
                   
                    if (index === 0) {
                        ost = value;
                    } else if (index === 1) {
                        bolle = value;
                    } else if (index === 2) {
                        kaffe = value;
                    } else if (index === 3) {
                        smoer = value;
                    } else if (index === 4) {
                        soedt = value;
                    }
                
            }
        }
    }
    }
            });
    commitBtn.addEventListener("click", async () => {
    const response = await fetch(`http://localhost:3000/specialister/bolleReviews?ost=${ost}&bolle=${bolle}&kaffe=${kaffe}&smoer=${smoer}&soedt=${soedt}`);
    const results = await response.json();
    console.log(results);
    opdaterSorteredeReviews(results);
});

    


