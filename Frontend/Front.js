//Community anmeldelser
//Er i brug
fetch("http://localhost:3000/community/anmeldelser")
    .then(response => response.json())

fetch("http://localhost:3000/community/anmeldelser")
    .then(response => response.json())

//Professionelle anmeldelser
//Er i brug
fetch("http://localhost:3000/specialister/bolleReviews")
    .then(response => response.json())

//Professionelle anmeldelser bageri
fetch("http://localhost:3000/specialister/bageri")
    .then(response => response.json())

//Professionelle anmeldelerne
fetch("http://localhost:3000/specialister/anmelder")
    .then(response => response.json())

//Bagerier
//Er i brug
fetch("http://localhost:3000/bagerier")
    .then(response => response.json())

///Bagerier Dropdown Community
//Er i brug
fetch("http://localhost:3000/bagerierDropdownCommunity")
    .then(response => response.json())
