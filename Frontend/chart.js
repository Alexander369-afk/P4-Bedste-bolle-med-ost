// ==================================================
// HENTNING AF BAGERIER
// ==================================================

const valgAfBageri = document.querySelector("#bageriNavn");
const valgAfBageri2 = document.querySelector("#bageriNavnAI");

// Henter bagerier og udfylder den valgte dropdown.
async function hentBagerier(endpoint, dropdown) {
    try {
        const response = await fetch(
            `http://localhost:3000/${endpoint}`
        );

        if (!response.ok) {
            throw new Error("Kunne ikke hente bagerier");
        }

        const bagerier = await response.json();

        bagerier.forEach(bageri => {
            const option = document.createElement("option");

            option.textContent = bageri.bageri_navn;
            option.value = bageri.bageri_id;

            dropdown.appendChild(option);
        });

    } catch (error) {
        console.error(error);
    }
}

// ==================================================
// OPRETTELSE AF RADAR CHARTS
// ==================================================

// Funktion til at oprette vores to oprindelige charts.
function opretRadar(canvas, titel, farve) {
    return new Chart(canvas, {
        type: "radar",

        data: {
            labels: ["Bolle", "Smør", "Ost", "Kaffe", "Sødt"],

            datasets: [{
                label: titel,
                data: [null, null, null, null, null],
                backgroundColor: farve,
                borderColor: "rgb(230, 126, 34)",
                borderWidth: 2
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            // Brugeren må ikke ændre anmeldelsernes ratings.
            plugins: {
                dragData: false
            },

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
}

// Professionelle anmeldelser.
const bmoChart = opretRadar(
    document.querySelector("#bmoRadar"),
    "Officielle BMO-anmeldelser",
    "rgba(230, 126, 34, 0.2)"
);

// Community-anmeldelser.
const bmoChart2 = opretRadar(
    document.querySelector("#bmoRadarAI"),
    "Community BMO-anmeldelser",
    "lightgrey"
);

// ==================================================
// OPDATERING AF RADAR CHARTS
// ==================================================

async function hentRatings(endpoint, bageriId, chart) {

    // Nulstiller chartet, hvis intet bageri er valgt.
    chart.data.datasets[0].data = [
        null, null, null, null, null
    ];

    chart.update();

    if (!bageriId) {
        return;
    }

    try {
        // Parameteren skal matche req.query i server.js.
        const response = await fetch(
            `http://localhost:3000/${endpoint}?bageri_id=${bageriId}`
        );

        if (!response.ok) {
            throw new Error("Kunne ikke hente ratings");
        }

        const anmeldelser = await response.json();

        if (anmeldelser.length === 0) {
            return;
        }

        const anmeldelse = anmeldelser[0];

        // Manglende ratings bevares som null.
        const kategorier = [
            "bolle", "smoer", "ost", "kaffe", "soedt"
        ];

        const ratings = kategorier.map(kategori => {
            return anmeldelse[kategori] == null
                ? null
                : Number(anmeldelse[kategori]);
        });

        chart.data.datasets[0].data = ratings;
        chart.update();

    } catch (error) {
        console.error(error);
    }
}

// Opdaterer det professionelle chart.
valgAfBageri.addEventListener("change", () => {
    hentRatings(
        "bagerierDropdown",
        valgAfBageri.value,
        bmoChart
    );
});

// Opdaterer community-chartet.
valgAfBageri2.addEventListener("change", () => {
    hentRatings(
        "bagerierDropdownCommunity",
        valgAfBageri2.value,
        bmoChart2
    );
});

// Udfylder begge dropdown-menuer.
hentBagerier("bagerier", valgAfBageri);
hentBagerier("bagerierCommunity", valgAfBageri2);

// ==================================================
// INTERAKTIVT RADAR CHART
// ==================================================

const priorityRadar = document.querySelector("#priorityRadar");
const commitBtn = document.querySelector("#commitBtn");

if (priorityRadar && commitBtn) {

    const priorityChart = new Chart(priorityRadar, {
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

        // AI start
        options: {
            responsive: true,
            maintainAspectRatio: false,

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
                    showTooltip: true
                }
            }
        }
        // AI slut
    });

    // Henter anmeldelser ud fra brugerens prioriteringer.
    commitBtn.addEventListener("click", async () => {

        const [ost, bolle, kaffe, smoer, soedt] =
            priorityChart.data.datasets[0].data;

        try {
            const response = await fetch(
                `http://localhost:3000/specialister/bolleReviews?ost=${ost}&bolle=${bolle}&kaffe=${kaffe}&smoer=${smoer}&soedt=${soedt}`
            );

            if (!response.ok) {
                throw new Error("Kunne ikke hente anbefalinger");
            }

            const results = await response.json();

            // Opdaterer anmeldelsernes rækkefølge.
            opdaterSorteredeReviews(results);

        } catch (error) {
            console.error(error);
        }
    });
}

