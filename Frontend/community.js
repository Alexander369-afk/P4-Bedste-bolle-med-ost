//Find HTML-elementerne (DOM-referencer)
    const brugerReviewsKnap  = document.querySelector(".switch input");
    const container = document.querySelector(".reviews-container");


    //Oprettelse af tomme arrays til data.
    let professionelleReviews = [];
    let brugerReviews = [];

//Viser dataen på siden.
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
            bmoScore.textContent = "BMO Score: " + review.bmoScore;

            if(review.bmoScore !== undefined){
                divBoks.appendChild(bmoScore)
            }

           const kitScore = document.createElement("p");
            kitScore.textContent = "Kit Score: " + review.kitScore;

            if(review.kitScore !== undefined){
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
           ost.textContent = "Ost score: " + review.oste;

           if(review.oste !== undefined){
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
            prisKit.textContent = "Prisen på kit'en: " + review.prisKit;

            if(review.prisKit !== undefined){
                divBoks.appendChild(prisKit)
            }

            const tekst = document.createElement("p");
            tekst.textContent = "Kommentar fra brugeren: " + review.kommentar;

            if(review.kommentar !== undefined){
                divBoks.appendChild(tekst);
            }


            const besoegsdato = document.createElement("p");
           besoegsdato.textContent = "Besøgsdato: " + review.besoegsdato;

           if(review.besoegsdato !== undefined){
               divBoks.appendChild(besoegsdato)
           }

           const link = document.createElement("p");
            link.textContent = "Instagram: " + review.link;

            if(review.link !== undefined) {
                divBoks.appendChild(link)
            }
            container.appendChild(divBoks);
        });
    }

//Definér funktionen der vælger visning (visReviews)
const reviewTekst = document.getElementById('reviewTekst');
function visReviews() {
        if (brugerReviewsKnap.checked){
            reviewTekst.textContent = "Vis professionelle reviews"
            RenderData(brugerReviews);
        }
        else{
            reviewTekst.textContent = "Vis bruger reviews";
            RenderData(professionelleReviews);
        }
    }

//Hvad der sker, når man trykker på knappen/slår til og fra.
    brugerReviewsKnap.addEventListener('change', function() {
        brugerReviewsKnap.textContent = "Vis bruger reviews";
        visReviews()
    });

//Hent data fra backend-serveren (hentData)
    async function hentData() {
        //Rådata fra serveren omdannes til JavaScript-arrays og gemmes i variablerne fra de tomme arrays.
        const responseProfessionelle = await fetch("http://localhost:3000/anmelder/professionel/reviews/");
        professionelleReviews = await responseProfessionelle.json();
        console.log("Professionelle:", professionelleReviews[0]);

        const responseBruger = await fetch("http://localhost:3000/community/anmeldere/info")
        brugerReviews = await responseBruger.json();
        console.log("Brugere:", brugerReviews[0]);

        //Kalder funktionen "visReviews", så brugeren ser de professionelle anmeldelser som standard.
        visReviews();
    }
//Kalder funktionen
    hentData();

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
        RenderData1(bageriOversigt, bageriAIoversigt);

        const bageriAIcommunityResponse = await fetch("http://localhost:3000/community/anmeldelser");
    bageriAIoversigt = await bageriAIcommunityResponse.json();
        console.log("Bageri oversigt", bageriOversigt [0]);
        console.log("BageriAIoversigt", bageriAIoversigt [0])

    }
hentBageriData();


//bollebasen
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
        const strafpoint = (Math.max(...alle- Math.min(...alle))) / 18;
        return { score: rund(gennemsnit - strafpoint), gennemsnit, strafpoint };
    }


    function laes(label) {
        if (label.value.trim() === "") return null;
        const value = Number(label.value.replace('.',','));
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

    Object.values(labels).forEach(f => f.addEventListener('input', opdater));
    document.getElementById('anmeldForm').addEventListener('submit', e => e.preventDefault());
    opdater();






