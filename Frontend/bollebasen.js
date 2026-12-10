const tabeller = {
    bmo: [
        { label: 'bageri_navn', navn: 'Sted' },
        { label: 'bageri_by', navn: 'By' },
        { label: 'bmo_score', navn: 'BMO-score', tal: true },
        { label: 'bolle', navn: 'Bolle', tal: true },
        { label: 'ost', navn: 'Ost', tal: true },
        { label: 'smoer', navn: 'Smør', tal: true },
    ],
kit: [
            { label: 'bageri_navn', navn: 'Sted' },
        { label: 'bageri_by', navn: 'By' },
        { label: 'kit_score', navn: 'Kit-score', tal: true },
        { label: 'bolle', navn: 'Bolle', tal: true },
        { label: 'ost', navn: 'Ost', tal: true },
        { label: 'smoer', navn: 'Smør', tal: true },
        { label: 'kaffe', navn: 'Kaffe', tal: true },
        { label: 'soedt', navn: 'Sødt', tal: true }
    ]
};

const tabel = document.getElementById('tabel');

function fmt(value) {
    return value == null || isNaN(value) ? '-' : Number(value).toFixed(1).replace('.',',');
}

function lavTabel(type, rows) {
    const kolonner = tabeller[type];

    const tabelElement = document.createElement('table');
    tabelElement.className = 'bmo-tabel';

    const thead = tabelElement.createTHead().insertRow();

    kolonner.forEach(k => {
        const th = document.createElement('th');
        th.textContent = k.navn;
        thead.appendChild(th);
    });

    const tbody = tabelElement.createTBody();

    rows.forEach(r => {
        const tr =tbody.insertRow();

        kolonner.forEach(k => {
            const td = tr.insertCell();

            td.textContent = k.tal ? fmt(r[k.label]) : (r[k.label] ?? '-');
            if (k.tal) td.className = 'tabel-tal';
        });
    });

    const ramme = document.createElement('div');
    ramme.className = 'tabel-ramme';
    ramme.appendChild(tabelElement);

    return ramme;
}

async function visTabel(type) {
    tabel.textContent = 'Henter...';

    try {
        const response = await fetch(`http://localhost:3000/anmeldelser/tabel?type=bmo`);

        if (!response.ok) {
        const tekst = await response.text();
        throw new Error(`Status  ${response.status}: ${tekst}`);
    }

        const rows = await response.json();
        console.log('Data fra serveren: ', rows);

        tabel.textContent = '';
        tabel.appendChild(lavTabel(type, rows));

    }   catch (error) {
            console.error('Kunne ikke hente tabellen: ', error);
            tabel.textContent = 'Error: ' + error.message;
    }
}

document.querySelectorAll('.tab').forEach(knap => {
    knap.addEventListener('click', () => {

        document.querySelectorAll('.tab').forEach(k =>
            k.classList.toggle('active', k === knap)
        );
        void visTabel(knap.dataset.type);
    });
});






