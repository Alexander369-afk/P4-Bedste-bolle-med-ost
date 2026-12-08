
// Funktion til at hente alle bagerier til vores dropdown-menu.
function extractData() {

    // Vi sender en GET-request til vores endpoint.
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

                // Vi giver hvert option-element bageriets id som value.
                bageriOption.value = bageri.bageri_id;

                // Vi tilføjer vores option-element til dropdown-menuen.
                valgAfBageri.appendChild(bageriOption)
            });

            console.log(bmo)
        });
}

// Vi refererer til vores dropdown-menu i HTML.
const valgAfBageri = document.querySelector("#bageriNavn");

// Vi kalder funktionen, så dropdown-menuen bliver fyldt med bagerier.
extractData();

// Vi lytter efter ændringer i dropdown-menuen og kalder buttonFunction.
valgAfBageri.addEventListener("change", buttonFunction);


// Funktion til at hente ratings for det valgte bageri.
function buttonFunction() {

    // Vi gemmer id'et på det bageri, brugeren har valgt.
    let bageriId = valgAfBageri.value;

    console.log("Valgt bageri:", bageriId);

    // Vi sender en request med det valgte bageri-ID til vores backend.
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

            // Hvis vores array er tomt, viser vi midlertidige værdier.
            if (bmo.length === 0) {
                bmoChart.data.datasets[0].data = [1, 2, 3, 4, 5];
                bmoChart.update();

                // Vi stopper vores callback, så vi ikke arbejder videre med et tomt array.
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

            console.log("Nye ratings:", ratings);

            // Vi erstatter vores eksisterende data med de nye ratings.
            bmoChart.data.datasets[0].data = ratings;

            // Vi opdaterer vores chart med de nye værdier.
            bmoChart.update();

            console.log("Chart opdateret:", bmoChart.data.datasets[0].data);
        })

        // Hvis fejl logger vi den i vores console.
        .catch(error => {
            console.error(error);
        });
}


// RADAR CHART - OFFICIELLE BMO-ANMELDELSER

// Vi refererer til vores canvas-element i HTML.
const bmoRadar = document.querySelector("#bmoRadar");

// Vi opretter vores første radar chart.
const bmoChart = new Chart(bmoRadar, {
    type: "radar",
    data: {

        // De fem kategorier vi visualiserer.
        labels: ["Bolle", "Smør", "Ost", "Kaffe", "Sødt"],

        datasets: [{
            label: "Officielle BMO-anmeldelser",

            // Midlertidige fake værdier.
            data: [4.8, 4.5, 5.1, 4.3, 4.7],
            backgroundColor: "rgba(230, 126, 34, 0.2)",
            borderColor: "rgb(230, 126, 34)",
            borderWidth: 2
        }]
    },

    // Vi definerer vores skala fra 0-7 med intervaller på 1.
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


// RADAR CHART - AI-COMMUNITY-ANMELDELSER

// Vi refererer til vores andet canvas-element i HTML.
const bmoRadar2 = document.querySelector("#bmoRadarAI");

// Vi opretter vores andet radar chart.
const bmoChart2 = new Chart(bmoRadar2, {
    type: "radar",
    data: {
        labels: ["Bolle", "Smør", "Ost", "Kaffe", "Sødt"],
        datasets: [{
            label: "AI-Community BMO-anmeldelser",

            // Midlertidige hardcodede værdier til vores community-chart.
            data: [3.2, 4.1, 2.6, 4.5, 3.9],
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

// Vi overskriver vores første charts startværdier.
bmoChart.data.datasets[0].data = [1, 2, 3, 4, 5];
bmoChart.update();
