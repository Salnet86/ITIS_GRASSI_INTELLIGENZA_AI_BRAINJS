// Temperature storiche di esempio
const temperature = [
    15, 16, 17, 18, 19,
    21, 22, 23, 22, 21,
    20, 19, 18, 17, 16,
    17, 19, 21, 23, 24,
    25, 26, 25, 24, 23,
    22, 21, 20, 19, 18
];

// Normalizzazione temperature
const min = Math.min(...temperature);
const max = Math.max(...temperature);

function normalize(value) {
    return (value - min) / (max - min);
}

function denormalize(value) {
    return value * (max - min) + min;
}

// Preparazione dati di addestramento
const trainingData = [];

for (let i = 3; i < temperature.length; i++) {

    trainingData.push({
        input: {
            giorno1: normalize(temperature[i - 3]),
            giorno2: normalize(temperature[i - 2]),
            giorno3: normalize(temperature[i - 1])
        },

        output: {
            temperatura: normalize(temperature[i])
        }
    });

}

// Creazione rete neurale
const net = new brain.NeuralNetwork({
    hiddenLayers: [8, 6],
    learningRate: 0.01
});

// Addestramento
net.train(trainingData, {
    iterations: 5000,
    errorThresh: 0.005,
    log: false
});

// Previsione dei prossimi 7 giorni
let ultimi = temperature.slice(-3);

const previsioni = [];

for (let i = 0; i < 7; i++) {

    const risultato = net.run({
        giorno1: normalize(ultimi[0]),
        giorno2: normalize(ultimi[1]),
        giorno3: normalize(ultimi[2])
    });

    const prevista = denormalize(risultato.temperatura);

    previsioni.push(Number(prevista.toFixed(1)));

    ultimi.shift();
    ultimi.push(prevista);
}

// Etichette grafico
const giorniStorici = temperature.map((_, i) =>
    "Giorno " + (i + 1)
);

const giorniFuturi = previsioni.map((_, i) =>
    "Giorno " + (temperature.length + i + 1)
);

// Grafico temperature reali
const datiReali = {
    x: giorniStorici,
    y: temperature,
    type: "scatter",
    mode: "lines+markers",
    name: "Temperature reali",
    line: {
        color: "blue",
        width: 3
    }
};

// Grafico previsioni
const datiPrevisioni = {
    x: [giorniStorici[giorniStorici.length - 1], ...giorniFuturi],
    y: [temperature[temperature.length - 1], ...previsioni],
    type: "scatter",
    mode: "lines+markers",
    name: "Previsioni AI",
    line: {
        color: "red",
        width: 3,
        dash: "dash"
    }
};

// Disegno grafico Plotly
Plotly.newPlot("grafico", [
    datiReali,
    datiPrevisioni
], {
    title: "Previsione temperatura con Brain.js",
    xaxis: {
        title: "Giorni"
    },
    yaxis: {
        title: "Temperatura (°C)"
    },
    template: "plotly_white"
});

// Risultati in console
console.log("Previsioni prossimi 7 giorni:");

previsioni.forEach((temp, i) => {
    console.log(
        `Giorno ${i + 1}: ${temp} °C`
    );
});
