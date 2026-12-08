const byer = ['Nørrebro', 'Østerbro', 'Indre by', 'Frederiksberg', 'Amager', 'Vesterbro', 'Aarhus', 'Nordvest'];
const antalByer = [22, 17, 14, 8, 8, 7, 7, 5];
const gennemsnitBmo = [4.5, 4.4, 4.1, 4.3, 4.8, 4.6, 4.9, 5.0];
const bedsteBmo = [5.5, 5.8, 5.6, 5.3, 5.4, 5.4, 5.8, 5.5]

const bmoGns = document.getElementById("bmoScore");
bmoGns.style.width = `${window.innerWidth}px`;

new Chart (bmoGns, {
    type: 'bar',
    data: {
        labels: byer,
        datasets: [
            {label: 'Gennemsnit rating', data: gennemsnitBmo, backgroundColor: '#FAA50F'},
            {label: 'Bedste sted', data: bedsteBmo, backgroundColor: '#845024'},
            //Mangler at finde navnet af bageriet "bedste sted".
        ]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {min: 1, max: 6}
        },
        plugins: {
            legend: {position: 'bottom'},
            tooltip: {
                callbacks: {
                    label: c => [` ${c.dataset.label}: ${c.formattedValue}`,
                        ` ${antalByer[c.dataIndex]} anmeldelser i ${byer[c.dataIndex]}`
                    ]
                }
            }
        }
    }
});

const gennemsnitKit = [4.4, 4.4, 4.1, 4.4, 4.8, 4.6, 4.7, 4.8];
const bedsteKit = [5.5, 5.7, 5.2, 5.1, 5.6, 5.3, 5.3, 4.6, 4.7, 4.8];

const kitGns = document.getElementById('kitScore');
kitGns.style.width = `${window.innerWidth}px`;

new Chart (kitGns, {
    type: 'bar',
    data: {
        labels: byer,
        datasets: [
            {label: 'Gennemsnit rating', data: gennemsnitKit, backgroundColor: '#FAA50F'},
            {label: 'Bedste sted', data: bedsteKit, backgroundColor: '#845024'},
        ]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {min: 1, max: 6}
        },
        plugins: {
            legend: {position: 'bottom'},
            tooltip: {
                callbacks: {
                    label: c => [` ${c.dataset.label}: ${c.formattedValue}`,
                        ` ${antalByer[c.dataIndex]} anmeldelser i ${byer[c.dataIndex]}`
                    ]
                }
            }
        }
    }
});

const bmoPrisIntervaller = [
    {label: '15-25kr', min: 0, max: 26},
    {label: '26-35kr', min: 26, max: 36},
    {label: '36-42kr', min: 36, max: 43},
    {label: '44-59kr', min: 43, max: 60},
    {label: 'Dyre steder', min: 60, max: Infinity}
];

const kitPrisIntervaller = [
    {label: '62-81kr', min: 62, max: 82},
    {label: '83-99kr', min: 82, max: 100},
    {label: '100-116kr', min: 100, max: 117},
    {label: '117-145kr', min: 117, max: 146},
    {label: 'Dyre steder', min: 146, max: Infinity}
];


