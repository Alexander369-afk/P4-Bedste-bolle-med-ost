    //Knap til at slå bruger reviews fra (DOM)
    fetch("http://localhost:3000/specialister/bolleReviews")
        .then(response => response.json())



    fetch("http://localhost:3000/community/anmeldelser")
        .then(response => response.json())
    //Skal være i parameteren (brugerR)

    const brugerReviewsKnap  = document.querySelector(".switch input");
    const container = document.querySelector(".reviews-container");

    let professionelleReviews = [];
    let brugerReviews = [];

    function RenderData(data) {
        container.textContent = "";

        data.forEach((review) => {
            const divBoks = document.createElement("div");
            divBoks.textContent = JSON.stringify(review);
            container.appendChild(divBoks);
            })
    }

    function visReviews() {
        if (brugerReviewsKnap.checked){
            RenderData(brugerReviews)
        }
        else{
            RenderData(professionelleReviews)
        }
    }
    brugerReviewsKnap.addEventListener('change', function() {
        console.log("Vis bruger reviews", brugerReviewsKnap.checked);
        visReviews()
    });

    async function hentData() {
        const responseProfessionelle = await fetch("http://localhost:3000/specialister/bolleReviews");
        professionelleReviews = await responseProfessionelle.json();
        console.log("Professionelle:", professionelleReviews[0]);

        const responseBruger = await fetch("http://localhost:3000/community/anmeldelser")
        brugerReviews = await responseBruger.json();
        console.log("Brugere:", brugerReviews[0]);

        visReviews();
    }
    hentData();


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






