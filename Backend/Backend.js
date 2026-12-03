
    fetch(`http://localhost:3000/main?`)
        .then(response => response.json())
        .then(bolleReviews=> {
            RenderData(bolleReviews);
        });

        
function RenderData(data) {

    const listPokemon = document.querySelector("#pokemonContainer");
}
  data.forEach(bolleReviews => {
  }