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
            container.appendChild(divBoks)
            }
        )};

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








