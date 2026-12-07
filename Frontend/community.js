//Knap til at slå bruger reviews fra (DOM)
const brugerreViewsKnap  = document.querySelector("button");
brugerreViewsKnap.addEventListener('click', function() {

    if (brugerreViewsKnap.textContent === "Vis bruger reviews") {
        brugerreViewsKnap.textContent = "vis professionelle reviews";
    }
    else {
        brugerreViewsKnap.textContent("Vis bruger reviews")
    }
});