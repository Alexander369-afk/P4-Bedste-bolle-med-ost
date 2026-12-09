//Knap til at slå bruger reviews fra (DOM)
fetch("http://localhost:3000/specialister/bolleReviews")
    .then(response => response.json())

/*function professionelleReviewsKnap(professionelleR, brugerR){
    const professionelleReviews  = document.querySelector(".filter");
}*/

fetch("http://localhost:3000/community/anmeldelser")
    .then(response => response.json())
//Skal være i parameteren (brugerR)


async function ReviewsKnap(){
    const responseProfessionelle = await fetch("http://localhost:3000/specialister/bolleReviews")
    const ProfessionelleData = await responseProfessionelle.json();

    const responseBruger = await fetch("http://localhost:3000/community/anmeldelser")
    const brugerData = await responseBruger.json();

    const professionelleReviewsKnap  = document.querySelector(".reviews-container");

    const brugerReviewsKnap  = document.querySelector(".reviews-container");

    const container = document.querySelector(".reviews-container");
    professionelleReviewsKnap.addEventListener('click', function() {
        console.log("clicked")
        if (professionelleReviewsKnap.textContent === "Vis professionelle reviews") {
            brugerReviewsKnap.textContent = "Vis bruger reviews"
        }
        else {
            professionelleReviewsKnap.textContent = "Vis professionelle reviews"
        }




})};
ReviewsKnap()

/*fetch("http://localhost:3000/specialister/bolleReviews")
.then(response => response.json())
    .then(professionelle => {
        RenderData(professionelle);
    });
}


function RenderData(data) {

    const listPokemon = document.querySelector(".reviews-container");
    listPokemon.replaceChildren();

    data.forEach(pokemondata => {*/

