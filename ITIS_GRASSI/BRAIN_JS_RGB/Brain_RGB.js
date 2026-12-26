// Creiamo la rete neurale
const net = new brain.NeuralNetwork({
    hiddenLayers: [8, 8]
});

// Genera un numero casuale
function random(min, max) {
    return Math.random() * (max - min) + min;
}

// Crea esempi di addestramento
const trainingData = [];

const colors = ["rosso", "verde", "blu"];

for (let color of colors) {

    for (let i = 0; i < 500; i++) {

        let rgb = {
            r: random(0, 1),
            g: random(0, 1),
            b: random(0, 1)
        };

        // Il colore scelto deve avere
        // il canale dominante
        if (color === "rosso") {
            rgb.r = random(0.55, 1);
            rgb.g = random(0, rgb.r);
            rgb.b = random(0, rgb.r);
        }

        if (color === "verde") {
            rgb.g = random(0.55, 1);
            rgb.r = random(0, rgb.g);
            rgb.b = random(0, rgb.g);
        }

        if (color === "blu") {
            rgb.b = random(0.55, 1);
            rgb.r = random(0, rgb.b);
            rgb.g = random(0, rgb.b);
        }

        let output = {
            rosso: color === "rosso" ? 1 : 0,
            verde: color === "verde" ? 1 : 0,
            blu: color === "blu" ? 1 : 0
        };

        trainingData.push({
            input: rgb,
            output: output
        });
    }
}

// Addestramento
net.train(trainingData, {
    iterations: 1000,
    errorThresh: 0.005,
    log: false
});

document.getElementById("status").innerText =
    "✅ Rete neurale addestrata!";

// Genera un nuovo colore
function generateColor() {

    const r = Math.random();
    const g = Math.random();
    const b = Math.random();

    const color = {
        r: r,
        g: g,
        b: b
    };

    // Mostra il colore
    const hex = "#" +
        [r, g, b].map(v =>
            Math.round(v * 255)
                .toString(16)
                .padStart(2, "0")
        ).join("");

    document.getElementById("colorBox").style.background = hex;

    document.getElementById("rgb").innerText =
        `RGB: ${Math.round(r*255)}, ${Math.round(g*255)}, ${Math.round(b*255)}`;

    // La rete neurale fa la previsione
    const result = net.run(color);

    // Trova il risultato più alto
    const prediction = Object.keys(result).reduce(
        (a, b) => result[a] > result[b] ? a : b
    );

    const confidence = result[prediction] * 100;

    document.getElementById("prediction").innerText =
        "🧠 La rete riconosce: " + prediction.toUpperCase();

    document.getElementById("confidence").innerText =
        "Confidenza: " + confidence.toFixed(2) + "%";

    // Sposta il quadratino
    const positions = {
        rosso: "16.66%",
        verde: "50%",
        blu: "83.33%"
    };

    document.getElementById("square").style.left =
        positions[prediction];
}
