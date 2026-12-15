//Anmeldelser
//Find HTML-elementerne (DOM-referencer/manipultaion)
    const brugerReviewsKnap  = document.querySelector(".switch input");
    const container = document.querySelector(".reviews-container");


    //Oprettelse af tomme arrays til data.
    let professionelleReviews = [];
    let brugerReviews = [];

//Viser dataen på siden. Men kun hvis det opfylder if-statementet (ellers ser det dumt ud på hjemmesiden)
    function RenderData(data) {
        container.textContent = "";

        data.forEach((review) => {
            const divBoks = document.createElement("article");
            divBoks.classList.add("review-card");

           const titel = document.createElement("h3");
           titel.textContent = "Review navn: " + (review.anmelder_navn || review.aicommunity_anmelder_navn);

           if(review.anmelder_navn || review.aicommunity_anmelder_navn !== undefined){
               divBoks.appendChild(titel);
           }

           const bageri = document.createElement("p");
           bageri.textContent = "Bageri: : " + review.bageri_navn;

           if(review.bageri_navn !== undefined){
               divBoks.appendChild(bageri);
           }

           const prisBmo = document.createElement("p");
           prisBmo.textContent = "Pris på bmo: " + review.pris_bmo;

           if(review.pris_bmo !== undefined){
               divBoks.appendChild(prisBmo);
           }

           const ostType = document.createElement("p");
           ostType.textContent = "Oste type: " + review.oste_type;

           if(review.oste_type !== undefined && review.oste_type !== "Ukendt"){
               divBoks.appendChild(ostType);
           }

           const bmoScore = document.createElement("p");
            bmoScore.textContent = "BMO Score: " + review.bmo_score;

            if(review.bmo_score !== undefined){
                divBoks.appendChild(bmoScore)
            }

           const kitScore = document.createElement("p");
            kitScore.textContent = "Kit Score: " + review.kit_score;

            if(review.kit_score !== undefined){
                divBoks.appendChild(kitScore)
            }

           const smoer = document.createElement("p");
            smoer.textContent = "Smør Score: " + review.smoer;

            if(review.smoer !== undefined){
                divBoks.appendChild(smoer)
            }

           const bolle = document.createElement("p");
           bolle.textContent = "Bolle Score: " + review.bolle;

           if(review.bolle !== undefined){
               divBoks.appendChild(bolle)
           }

           const ost = document.createElement("p");
           ost.textContent = "Ost score: " + review.ost;

           if(review.ost !== undefined){
               divBoks.appendChild(ost)
           }

           const kaffe = document.createElement("p");
           kaffe.textContent = "Kaffe Score: " + review.kaffe;

           if(review.kaffe !== undefined){
               divBoks.appendChild(kaffe)
           }

           const soedt = document.createElement("p");
           soedt.textContent = "Sødt Score: " + review.soedt;

           if(review.soedt !== undefined){
               divBoks.appendChild(soedt)
           }

           const prisKit = document.createElement("p");
            prisKit.textContent = "Prisen på kit'en: " + review.pris_kit;

            if(review.pris_kit !== undefined){
                divBoks.appendChild(prisKit)
            }

            const tekst = document.createElement("p");
            tekst.textContent = "Kommentar fra brugeren: " + review.kommentar;

            if(review.kommentar !== undefined){
                divBoks.appendChild(tekst);
            }


            const besoegsdato = document.createElement("p");
           besoegsdato.textContent = "Besøgsdato: " + review.besoegsdato?.split('T')[0];

           if(review.besoegsdato !== undefined){
               divBoks.appendChild(besoegsdato)
           }

           //Laver instagram til et link, som åbner i et nyt vindue, og ikke det samme.
            //Linket gjorde boksen for stor, til at der kunne være 2 bokse ved siden af hinanden.
           const link = document.createElement("a");
            link.textContent = "Instagram: ";
            link.href = review.link;
            link.target = "_blank";

            if(review.link !== undefined) {
                divBoks.appendChild(link)
            }
            container.appendChild(divBoks);
        });
    }

//Definére funktionen, der vælger visning af professionelle og bruger reviews, plus teksten til(visReviews)
const reviewTekst = document.getElementById('reviewTekst');
const overskrift = document.getElementById("overskrift-tag");
    function visReviews() {
        if (brugerReviewsKnap.checked){
            reviewTekst.textContent = "Vis professionelle anmeldelser";
            overskrift.textContent = "Bruger anmeldelser";
            RenderData(brugerReviews);
        }
        else{
            reviewTekst.textContent = "Vis bruger anmeldelser";
            overskrift.textContent = "Professionelle anmeldelser";
            RenderData(professionelleReviews);
        }
    }

// Hvad der sker, når man trykker på knappen/slår til og fra.
// Vi kontrollerer først, om knappen eksisterer på siden.
if (brugerReviewsKnap) {
    brugerReviewsKnap.addEventListener('change', function() {
        brugerReviewsKnap.textContent = "Vis bruger reviews";
        visReviews();
    });
}
    function opdaterSorteredeReviews(nyeReviews) {
    professionelleReviews = nyeReviews;
    brugerReviewsKnap.checked = false;
    visReviews();
}

//Fetcher data fra backend serveren (hentData)
    async function hentData() {
        //Rådata fra serveren omdannes til JavaScript-arrays og gemmes i variablerne fra de tomme arrays.
        const responseProfessionelle = await fetch("http://localhost:3000/specialister/bolleReviews");
        professionelleReviews = await responseProfessionelle.json();
        console.log("Professionelle:", professionelleReviews[0]);

        const responseBruger = await fetch("http://localhost:3000/community/anmeldelser");

        if(!responseBruger.ok){
            throw new Error('Kunne ikke hente community-anmeldelser."');
        }

        brugerReviews = await responseBruger.json();
        console.log("Community-anmeldelser:", brugerReviews[0]);

        //Kalder funktionen "visReviews", så brugeren ser de professionelle anmeldelser som standard.
        visReviews();
    }
//Kalder funktionen
    hentData();

//Bageri
//En oversigt over hvert bageri
const bageriKontainer = document.querySelector(".bageri-container");

let bageriOversigt = [];
let bageriAIoversigt = [];

    function RenderData1(data1) {
    bageriKontainer.textContent = "";

    data1.forEach((bageriReview) => {
        const divBoks1 = document.createElement("div");
        divBoks1.classList.add("bageri-kort");

        const bageriId = document.createElement("p");
        bageriId.textContent = "Bageri id: " + (bageriReview.bageri_id || bageriReview.Bageri_bageri_id);

        const bageri = document.createElement("p");
        bageri.textContent = "Bageri: " + bageriReview.bageri_navn;

        const samletScore = document.createElement("p");
        samletScore.textContent = "Samlet Score: " + bageriReview.bmo_score;

        divBoks1.appendChild(bageriId);
        divBoks1.appendChild(bageri);
        divBoks1.appendChild(samletScore);
        bageriKontainer.appendChild(divBoks1);
    })}



    async function hentBageriData() {
    const bageriResponse = await fetch("http://localhost:3000/bagerier");
    bageriOversigt = await bageriResponse.json();
        // Vi finder vores dropdown-menu i HTML.
        const bageriDropdown = document.getElementById("bagerier");

if (bageriDropdown) {
    bageriOversigt.forEach(bageri => {
        const option = document.createElement("option");
        option.textContent = bageri.bageri_navn;
        option.value = bageri.bageri_id;
        bageriDropdown.appendChild(option);
    });
}

// Vi gennemgår alle bagerier fra vores database.
        bageriOversigt.forEach(bageri => {

            // Vi opretter et option-element til hvert bageri.
            const option = document.createElement("option");

            // Vi viser bageriets navn og gemmer dets ID.
            option.textContent = bageri.bageri_navn;
            option.value = bageri.bageri_id;

            // Vi tilføjer bageriet til vores dropdown-menu.
            bageriDropdown.appendChild(option);
        });

        RenderData1(bageriOversigt, bageriAIoversigt);

        const bageriAIcommunityResponse = await fetch("http://localhost:3000/community/anmeldelser");
    bageriAIoversigt = await bageriAIcommunityResponse.json();
        console.log("Bageri oversigt", bageriOversigt [0]);
        console.log("BageriAIoversigt", bageriAIoversigt [0])

    }
hentBageriData();
const anmeldelseForm = document.getElementById("anmeldelseForm");

if (anmeldelseForm) {

    const labels = {
        bolle: document.getElementById('bolle'),
        ost: document.getElementById('ost'),
        smoer: document.getElementById('smoer'),
        kaffe: document.getElementById('kaffe'),
        soedt: document.getElementById('soedt')
    };

    function rund(tal) {
        return Math.floor(tal * 10 + 0.5 + 1e-9) / 10;
    }

    function beregnBmo(bolle, ost, smoer) {
        const gennemsnit = (3 * bolle + 2 * ost + 1 * smoer) / 6;
        const strafpoint = (Math.max(bolle, ost, smoer) - Math.min(bolle, ost, smoer)) / 12;
        return { score: rund(gennemsnit - strafpoint), gennemsnit, strafpoint };
    }

    function beregnKit(bolle, ost, soedt, smoer, kaffe) {
        const alle = [bolle, ost, soedt, smoer, kaffe];
        const gennemsnit = (3 * bolle + 2 * ost + 2 * soedt + 1 * smoer + 1 * kaffe) / 9;
        const strafpoint = (Math.max(...alle) - Math.min(...alle)) / 18;
        return { score: rund(gennemsnit - strafpoint), gennemsnit, strafpoint };
    }


    function laes(label) {
        if (label.value.trim() === "") return null;
        const value = Number(label.value);
        return Number.isFinite(value) && value >= 1 && value <= 6 ? value : NaN;
    }

    const fmt = tal => tal.toFixed(1).replace('.',',');
    const fmt2 = tal => tal.toFixed(2).replace(',',',');

    function opdater() {
        const value = {};
        let ugyldig = false;
        for (const [navn, label] of Object.entries(labels)) {
            value[navn] = laes(label);
            const forkert = Number.isNaN(value[navn]);
            label.classList.toggle('forkert', forkert);
            if (forkert) ugyldig = true;
        }

// Vi overfører brugerens karakterer til vores radar chart.
// Rækkefølgen svarer til vores labels i Chart.js.
        bmoChart.data.datasets[0].data[0] = value.bolle;
        bmoChart.data.datasets[0].data[1] = value.smoer;
        bmoChart.data.datasets[0].data[2] = value.ost;
        bmoChart.data.datasets[0].data[3] = value.kaffe;
        bmoChart.data.datasets[0].data[4] = value.soedt;

// Vi opdaterer chartet med de nye karakterer.
        bmoChart.update();

        const bmoKlar = [value.bolle, value.ost, value.smoer].every(x => x !== null && !Number.isNaN(x));
        if(bmoKlar) {
            const r = beregnBmo(value.bolle, value.ost, value.smoer);
            vis('bmo', r);
        } else {
            nulstil('bmo', 'Udfyld bolle, ost og smør');
        }


        const kitKlar = [value.bolle, value.ost, value.smoer, value.kaffe, value.soedt].every(x => x !== null && !Number.isNaN(x));
        if(kitKlar) {
            const r = beregnKit(value.bolle, value.ost, value.soedt, value.smoer, value.kaffe);
            vis('kit', r);
        } else {
            nulstil('kit', 'Udfyld alle fem karakterer');
        }
    }


    function vis(type, r) {
        document.getElementById(type + 'Resultat').textContent = fmt(r.score);
        document.getElementById(type + 'Info').textContent = `Gennemsnit ${fmt2(r.gennemsnit)} - strafpoint ${fmt2(r.strafpoint)}`;
        document.getElementById(type + 'Boks').classList.add('klar');
    }

    function nulstil(type, tekst) {
        document.getElementById(type + 'Resultat').textContent = '-';
        document.getElementById(type + 'Info').textContent = tekst;
        document.getElementById(type + 'Boks').classList.remove('klar');
    }

// Vi finder vores canvas-element i HTML.
const brugerBMO = document.querySelector("#brugerBMO");

// Vi opretter vores radar chart.
const bmoChart = new Chart(brugerBMO, {

    // Vi vælger radar som vores chart-type.
    type: "radar",

    data: {

        // Vi definerer de fem kategorier, vi vil visualisere.
        labels: ["Bolle", "Smør", "Ost", "Kaffe", "Sødt"],

        datasets: [{

            // Vi giver vores datasæt et navn.
            label: "Din BMO-anmeldelse",

            // Startværdier, inden brugeren indtaster karakterer.
            data: [0, 0, 0, 0, 0],

            // Vi definerer farven på området inde i vores chart.
            backgroundColor: "rgba(230, 126, 34, 0.2)",

            // Vi definerer farven og tykkelsen på vores kant.
            borderColor: "rgb(230, 126, 34)",
            borderWidth: 2
        }]
    },

    // Vi definerer indstillingerne for vores chart.
    options: {

        // Chartet tilpasser sig størrelsen på vores CSS-container.
        responsive: true,
        maintainAspectRatio: false,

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


// Vi lytter efter ændringer i brugerens inputfelter.
Object.values(labels).forEach(f => f.addEventListener('input', opdater));

// Vi forhindrer formularen i at genindlæse hjemmesiden.
document.getElementById('anmeldelseForm').addEventListener('submit', async e => {
    e.preventDefault();


const form = document.getElementById('anmeldelseForm');
const besked = document.getElementById('beskedTekst');
const send = document.getElementById('sendKnap');

const hentTal = id => {
    const label = document.getElementById(id);
    return label.value.trim() === '' ? null : Number(label.value);
};

const bolle = hentTal('bolle');
const ost = hentTal('ost');
const smoer = hentTal('smoer');
const kaffe = hentTal('kaffe');
const soedt = hentTal('soedt');

const gyldigKarakter = tal =>
    tal !== null &&
    Number.isFinite(tal) &&
    tal >= 1 &&
    tal <= 6 &&
    Number.isInteger(tal * 2 );

if (!document.getElementById('bagerier').value) {
    besked.textContent = 'Vælg et bageri.';
    return;
}

if (![bolle, ost, smoer].every(gyldigKarakter)) {
    besked.textContent = 'Udfyld bolle, ost og smør med karakterer fra 1 til 6.';
    return;
}

if ((kaffe === null) !== (soedt === null)) {
    besked.textContent = 'Udfyld både kaffe og sødt for at få en KIT-score'
    return;
}

if (kaffe !== null && (!gyldigKarakter(kaffe) || !gyldigKarakter(soedt))) {
    besked.textContent = 'Kaffe og sødt skal være mellem 1 og 6.';
    return;
}

const prisBmo = hentTal('pris_bmo');
const prisKit = hentTal('pris_kit');

if (
        (prisBmo !== null && (!Number.isFinite(prisBmo) || prisBmo < 0)) ||
        (prisKit !== null && (!Number.isFinite(prisKit) || prisKit < 0))
    ) {
    besked.textContent = 'Priserne skal være gyldige tal.';
    return;
}

const anmeldelse = {
    bageri_id: document.getElementById('bagerier').value,
    bolle: bolle,
    ost: ost,
    smoer: smoer,
    kaffe: kaffe,
    soedt: soedt,
    oste_type: document.getElementById('oste_type').value,
    pris_bmo: prisBmo,
    pris_kit: prisKit,
    kommentar: document.getElementById('kommentar').value
};

send.disabled = true;
besked.textContent = 'Sender anmeldelse. . .';

try {
    const response = await fetch('http://localhost:3000/community/opret/anmeldelser' , {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(anmeldelse)
    });

    const resultat = await response.json();

    if (!response.ok) {
        throw new Error(resultat.fejl || 'Kunne ikke gemme anmeldelsen.');
    }

    besked.textContent = 'Anmeldelsen er gemt! BMO-score: ' + resultat.bmo_score
        + (resultat.kit_score != null
            ? '| KIT-score: ' + resultat.kit_score
            : '');

    form.reset();
    opdater();
    await hentData();

    } catch (error) {
        console.error('Fejl ved afsendelse:', error);
        besked.textContent = error.message;
    } finally {
    send.disabled = false;
    }
});

}



