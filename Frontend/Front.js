//Community anmeldelser
fetch("http://localhost:3000/community/anmeldelser")
    .then(response => response.json())

//Professionelle anmeldelser
fetch("http://localhost:3000/specialister/bolleReviews")
    .then(response => response.json())

//Professionelle anmeldelser bageri
fetch("http://localhost:3000/specialister/bageri")
    .then(response => response.json())

//Professionelle anmeldelerne
fetch("http://localhost:3000/specialister/anmelder")
    .then(response => response.json())

//Bagerier
fetch("http://localhost:3000/bagerier")
    .then(response => response.json())

///Bagerier Dropdown Community
fetch("http://localhost:3000/bagerierDropdownCommunity")
    .then(response => response.json())
