# ITIS_GRASSI_INTELLIGENZA_AI_BRAINJS

🧠 Sistemi di Intelligenza Artificiale – Brain.js e JavaScript
Istituto Tecnico Industriale ITIS Grassi
anno 2017 - 2018 post diploma 
Indirizzo: IFTS – Informatica e Telecomunicazioni
Materia: Tecniche di Progettazione e Applicazioni Informatiche 4.0
Progetto: Sistemi di Intelligenza Artificiale
Modulo universitario: Università degli Studi di Torino – eCampus
Docente: Prof.ssa Mariella Statistica
Studente: Cardillo Giuseppe

📚 Descrizione del progetto

Questo repository raccoglie una serie di esercitazioni e applicazioni pratiche sviluppate in JavaScript utilizzando Brain.js, una libreria che permette di creare e addestrare reti neurali artificiali direttamente attraverso il codice JavaScript.

Il progetto ha l'obiettivo di comprendere il funzionamento dell'intelligenza artificiale attraverso esempi pratici, sperimentando l'addestramento di reti neurali, la classificazione dei dati, le previsioni e il riconoscimento del linguaggio naturale.

Le attività comprendono tre applicazioni principali:

Riconoscimento dei colori tramite rete neurale.
Previsione delle temperature dei giorni successivi.
Creazione di un assistente vocale intelligente.
🧠 1. Riconoscimento dei colori con Brain.js
Obiettivo

Realizzare una rete neurale artificiale capace di riconoscere il colore dominante di un'immagine rappresentata attraverso i suoi valori RGB.

I tre colori utilizzati sono:

Rosso
Verde
Blu

La rete neurale riceve in ingresso tre valori numerici:

r: componente rossa.
g: componente verde.
b: componente blu.

I valori sono compresi tra 0 e 1.

Creazione della rete neurale
javascript
const net = new brain.NeuralNetwork({
    hiddenLayers: [8, 8]
});


Questa istruzione crea una rete neurale artificiale utilizzando Brain.js.

brain.NeuralNetwork() crea una nuova rete neurale.
hiddenLayers definisce gli strati nascosti della rete.
[8, 8] indica che sono presenti due strati nascosti, ciascuno composto da 8 neuroni.

Gli strati nascosti elaborano le informazioni ricevute e permettono alla rete di apprendere le relazioni tra i valori RGB e il colore dominante.

Generazione dei dati casuali
javascript
function random(min, max) {
    return Math.random() * (max - min) + min;
}


Questa funzione genera un numero casuale compreso tra un valore minimo e uno massimo.

Viene utilizzata per creare numerosi esempi RGB da fornire alla rete neurale durante l'addestramento.

Creazione dei dati di addestramento
javascript
const trainingData = [];

const colors = ["rosso", "verde", "blu"];


Viene creato un array vuoto chiamato trainingData, che conterrà gli esempi utilizzati per addestrare la rete.

Successivamente vengono definiti i tre colori da riconoscere.

Il ciclo:

javascript
for (let color of colors) {
    for (let i = 0; i < 500; i++) {
        // Generazione degli esempi
    }
}


genera 500 esempi per ciascun colore, ottenendo complessivamente 1500 esempi di addestramento.

Creazione dei valori RGB
javascript
let rgb = {
    r: random(0, 1),
    g: random(0, 1),
    b: random(0, 1)
};


Vengono generati tre numeri casuali che rappresentano le componenti del colore.

Successivamente il programma modifica i valori in modo che il colore scelto abbia il canale RGB dominante.

Per esempio, nel caso del rosso:

javascript
if (color === "rosso") {
    rgb.r = random(0.55, 1);
    rgb.g = random(0, rgb.r);
    rgb.b = random(0, rgb.r);
}


Il valore rosso viene generato tra 0.55 e 1, mentre verde e blu assumono valori inferiori al rosso.

Lo stesso procedimento viene applicato al verde e al blu.

Creazione dell'output
javascript
let output = {
    rosso: color === "rosso" ? 1 : 0,
    verde: color === "verde" ? 1 : 0,
    blu: color === "blu" ? 1 : 0
};


Questa parte definisce la risposta corretta che la rete deve imparare.

Si utilizza l'operatore ternario:

1 indica la categoria corretta.
0 indica una categoria non corretta.

In questo modo la rete impara ad associare ogni combinazione RGB alla rispettiva categoria.

Addestramento della rete
javascript
net.train(trainingData, {
    iterations: 1000,
    errorThresh: 0.005,
    log: false
});


Questa istruzione avvia l'addestramento.

iterations: numero massimo di iterazioni.
errorThresh: soglia di errore desiderata.
log: disattiva la visualizzazione dei messaggi di addestramento.

Durante questa fase la rete modifica i propri pesi interni per imparare a classificare correttamente i colori.

Previsione del colore
javascript
const result = net.run(color);


La funzione net.run() utilizza la rete già addestrata per analizzare un nuovo colore RGB.

Per individuare la categoria con il valore più alto viene utilizzato:

javascript
const prediction = Object.keys(result).reduce(
    (a, b) => result[a] > result[b] ? a : b
);


Il programma confronta i valori restituiti dalla rete e seleziona quello maggiore.

Infine calcola la confidenza:

javascript
const confidence = result[prediction] * 100;


Il risultato viene mostrato nell'interfaccia insieme al colore generato.

Risultato: un'applicazione capace di generare colori casuali e classificare il loro canale dominante utilizzando una rete neurale artificiale.

🌡️ 2. Previsione delle temperature con Brain.js e Plotly
Obiettivo

Realizzare un sistema di intelligenza artificiale che utilizza dati storici di temperatura per prevedere le temperature dei successivi 7 giorni.

Il programma utilizza Brain.js per l'addestramento della rete neurale e Plotly.js per rappresentare graficamente i dati reali e le previsioni.

Dati iniziali
javascript
const temperature = [
    15, 16, 17, 18, 19,
    21, 22, 23, 22, 21,
    20, 19, 18, 17, 16,
    17, 19, 21, 23, 24,
    25, 26, 25, 24, 23,
    22, 21, 20, 19, 18
];


L'array contiene 30 temperature di esempio.

Questi valori rappresentano i dati storici che la rete utilizzerà per apprendere l'andamento delle temperature.

Normalizzazione dei dati
javascript
const min = Math.min(...temperature);
const max = Math.max(...temperature);

function normalize(value) {
    return (value - min) / (max - min);
}


La normalizzazione trasforma i valori originali in numeri compresi tra 0 e 1.

Questo procedimento facilita l'elaborazione dei dati da parte della rete neurale.

Per riportare il risultato alla temperatura originale viene utilizzata la funzione:

javascript
function denormalize(value) {
    return value * (max - min) + min;
}

Preparazione dei dati di addestramento
javascript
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


Questa parte crea gli esempi che verranno utilizzati per addestrare la rete.

La rete riceve in ingresso le temperature dei tre giorni precedenti e deve prevedere quella del giorno successivo.

Esempio:

Giorno 1: 15 °C
Giorno 2: 16 °C
Giorno 3: 17 °C
Risultato atteso: 18 °C

In questo modo la rete apprende una relazione tra le temperature dei giorni precedenti e quella successiva.

Creazione e addestramento della rete
javascript
const net = new brain.NeuralNetwork({
    hiddenLayers: [8, 6],
    learningRate: 0.01
});


Viene creata una rete neurale con due strati nascosti:

Primo strato: 8 neuroni.
Secondo strato: 6 neuroni.

learningRate definisce il tasso di apprendimento della rete.

L'addestramento viene effettuato con:

javascript
net.train(trainingData, {
    iterations: 5000,
    errorThresh: 0.005,
    log: false
});


La rete analizza gli esempi disponibili e cerca di ridurre progressivamente l'errore di previsione.

Previsione dei successivi 7 giorni
javascript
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


Questa parte esegue le previsioni.

Il programma:

Recupera le ultime tre temperature disponibili.
Le inserisce nella rete neurale.
Ottiene la temperatura prevista.
Riporta il risultato alla scala originale.
Inserisce il valore nell'array delle previsioni.
Aggiorna i tre valori utilizzati per la previsione successiva.

Questo procedimento viene ripetuto per sette volte.

Si tratta di una previsione ricorsiva: ogni nuova temperatura prevista viene utilizzata per calcolare quella del giorno seguente.

Creazione del grafico con Plotly
javascript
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


Plotly.js permette di rappresentare graficamente i risultati.

Il grafico mostra:

Linea blu: temperature storiche reali.
Linea rossa tratteggiata: temperature previste dalla rete neurale.

Risultato: un'applicazione che utilizza l'intelligenza artificiale per analizzare dati numerici e generare previsioni future.

Nota: i dati sono simulati e il progetto ha finalità didattiche. Le previsioni non rappresentano un modello meteorologico reale e non devono essere considerate previsioni scientifiche del tempo.

🎙️ 3. Assistente vocale intelligente con Brain.js
Obiettivo

Realizzare un assistente vocale che sia in grado di:

Ascoltare la voce dell'utente attraverso il microfono.
Trasformare la voce in testo.
Riconoscere il significato generale di una frase.
Classificare il comando utilizzando Brain.js.
Generare una risposta automatica.
Riprodurre la risposta attraverso la sintesi vocale.
Visualizzare le statistiche dei comandi riconosciuti.

Il progetto utilizza JavaScript, Brain.js, Speech Recognition, Speech Synthesis e Plotly.js.

Tecnologie utilizzate
Tecnologia	Funzione
HTML5	Struttura della pagina
CSS3	Grafica e interfaccia
JavaScript	Logica dell'applicazione
Brain.js	Rete neurale artificiale
Speech Recognition	Riconoscimento vocale
Speech Synthesis	Riproduzione vocale
Plotly.js	Grafici statistici
1. Dati di addestramento
javascript
let dati = [
    ["ciao", "saluto"],
    ["buongiorno", "saluto"],
    ["accendi la luce", "accensione"],
    ["spegni la luce", "spegnimento"],
    ["che ore sono", "orario"],
    ["arrivederci", "uscita"]
];


I dati di addestramento sono organizzati in coppie.

Ogni coppia contiene:

Una frase scritta dall'utente.
La categoria a cui appartiene la frase.

Le categorie utilizzate sono cinque:

saluto
accensione
spegnimento
orario
uscita

La rete neurale deve imparare a riconoscere queste categorie.

2. Elaborazione del testo
javascript
function parole(testo) {
    return testo.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9 ]/g, " ")
        .split(/\s+/)
        .filter(x => x.length > 0);
}


Questa funzione prepara il testo prima di inviarlo alla rete neurale.

Le operazioni effettuate sono:

toLowerCase(): trasforma tutte le lettere in minuscolo.
normalize("NFD"): separa i caratteri accentati dai relativi segni.
replace(): elimina gli accenti e i caratteri speciali.
split(): divide la frase in singole parole.
filter(): elimina gli elementi vuoti.

Esempio:

Input:

text
"CIAO, COME STAI?"


Output:

javascript
["ciao", "come", "stai"]


Questa fase è importante perché permette di uniformare le frasi prima della classificazione.

3. Creazione del vocabolario
javascript
function preparaVocabolario() {
    vocabolario = [
        ...new Set(dati.flatMap(d => parole(d[0])))
    ];
}


Il vocabolario contiene tutte le parole differenti presenti nelle frasi di addestramento.

Si utilizzano:

flatMap() per estrarre le parole da tutte le frasi.
Set() per eliminare le parole duplicate.
... per trasformare il risultato in un array.
4. Trasformazione delle parole in numeri
javascript
function vettore(testo) {
    const tokens = parole(testo);
    let result = {};

    vocabolario.forEach(p => {
        result[p] = tokens.includes(p) ? 1 : 0;
    });

    return result;
}


La rete neurale non comprende direttamente le parole come farebbe una persona.

Per questo motivo il programma trasforma il testo in un vettore numerico.

Ogni parola del vocabolario viene rappresentata con:

1 se è presente nella frase.
0 se non è presente.

Questo sistema viene chiamato rappresentazione Bag of Words.

Esempio:

Vocabolario:

javascript
["ciao", "come", "stai", "accendi"]


Frase:

text
"ciao come stai"


Vettore risultante:

javascript
{
    ciao: 1,
    come: 1,
    stai: 1,
    accendi: 0
}

5. Addestramento della rete neurale
javascript
net = new brain.NeuralNetwork({
    hiddenLayers: [16, 8],
    learningRate: 0.01
});


Viene creata una rete neurale composta da due strati nascosti.

Primo strato: 16 neuroni.
Secondo strato: 8 neuroni.

Il tasso di apprendimento è impostato a 0.01.

Successivamente viene eseguito:

javascript
net.train(training, {
    iterations: 3000,
    errorThresh: 0.01,
    log: false
});


La rete analizza le frasi e apprende ad associarle alle rispettive categorie.

Quando vengono aggiunte nuove frasi, il programma esegue nuovamente l'addestramento.

6. Riconoscimento dei comandi
javascript
function riconosci(testo) {
    if (!net) {
        addestra();
    }

    const input = vettore(testo);

    const output = net.run(input);

    const risultati = Object.entries(output)
        .sort((a,b) => b[1] - a[1]);

    return {
        categoria: risultati[0][0],
        confidence: risultati[0][1]
    };
}


La funzione riconosci() riceve una frase e la passa alla rete neurale.

La rete restituisce un valore numerico per ciascuna categoria.

Il programma ordina i risultati dal valore più alto al più basso e seleziona la categoria con il punteggio maggiore.

Il valore ottenuto viene utilizzato come indicatore di confidenza della classificazione.

7. Generazione delle risposte
javascript
function rispostaAI(categoria) {
    const risposte = {
        saluto: [
            "Ciao! Come posso aiutarti?"
        ],
        accensione: [
            "Comando accensione riconosciuto."
        ],
        spegnimento: [
            "Comando spegnimento riconosciuto."
        ]
    };
}


In base alla categoria riconosciuta, il programma seleziona una risposta.

Le risposte possono essere diverse per ogni categoria e vengono scelte casualmente tra quelle disponibili.

8. Sintesi vocale
javascript
function parla(testo) {
    if (!("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const voce = new SpeechSynthesisUtterance(testo);

    voce.lang = "it-IT";
    voce.rate = 1;
    voce.pitch = 1;

    speechSynthesis.speak(voce);
}


Questa funzione permette all'assistente di parlare.

Utilizza l'API Speech Synthesis del browser.

SpeechSynthesisUtterance() crea il messaggio vocale.
lang = "it-IT" imposta la lingua italiana.
rate controlla la velocità della voce.
pitch controlla il tono.
speechSynthesis.speak() riproduce il messaggio.
9. Riconoscimento vocale
javascript
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


Questa istruzione verifica la disponibilità della tecnologia Speech Recognition nel browser.

Viene utilizzata per trasformare la voce dell'utente in testo.

javascript
recognition.lang = "it-IT";
recognition.continuous = false;
recognition.interimResults = true;


Le impostazioni indicano:

Lingua italiana.
Riconoscimento di una singola sessione di ascolto.
Visualizzazione dei risultati anche durante l'elaborazione.

Quando il browser riconosce una frase, questa viene inviata alla funzione elabora().

10. Statistiche con Plotly.js
javascript
function aggiornaGrafico() {
    const valori = categorie.map(c => statistiche[c]);

    Plotly.react("grafico", [{
        x: categorie,
        y: valori,
        type: "bar"
    }]);
}


Il programma registra il numero di volte in cui viene riconosciuta ciascuna categoria.

Plotly.js utilizza questi dati per creare un grafico a barre aggiornato dinamicamente.

Il grafico permette di osservare quali comandi vengono utilizzati maggiormente.

Risultato: un assistente vocale sperimentale che utilizza una rete neurale per classificare frasi, rispondere vocalmente e raccogliere statistiche sulle interazioni.

Nota: l'assistente riconosce le categorie apprese durante l'addestramento, ma non comprende il linguaggio naturale come un modello linguistico avanzato. I comandi di accensione e spegnimento vengono riconosciuti e confermati vocalmente, ma non controllano realmente dispositivi esterni.

🛠️ Installazione e utilizzo

Per eseguire i progetti è necessario un browser moderno, preferibilmente Google Chrome.

Le librerie utilizzate possono essere caricate tramite CDN.

Brain.js
HTML
<script src="https://cdn.jsdelivr.net/npm/brain.js"></script>

Plotly.js
HTML
<script src="https://cdn.plot.ly/plotly-2.35.2.min.js"></script>

Avvio
Scaricare o clonare il repository GitHub.
Aprire la cartella del progetto.
Aprire il file HTML con un browser compatibile.
Per l'assistente vocale, autorizzare l'accesso al microfono.
Utilizzare i pulsanti presenti nell'interfaccia.

Per il riconoscimento vocale è consigliato utilizzare Chrome e una connessione HTTPS oppure localhost.

🎯 Obiettivi didattici raggiunti

Attraverso queste esercitazioni è stato possibile approfondire:

Il funzionamento delle reti neurali artificiali.
La creazione di reti neurali con Brain.js.
Gli strati nascosti e i neuroni.
Il concetto di addestramento e apprendimento automatico.
La gestione di dati numerici e testuali.
La normalizzazione dei dati.
La classificazione automatica.
La previsione di valori futuri.
Il riconoscimento vocale.
La sintesi vocale.
La rappresentazione grafica dei dati.
L'integrazione di librerie JavaScript esterne.
📖 Conclusioni

Questo progetto rappresenta un'introduzione pratica al mondo dell'intelligenza artificiale e del Machine Learning attraverso JavaScript.

Le tre applicazioni dimostrano come una rete neurale possa essere utilizzata per svolgere attività differenti: riconoscere colori, analizzare dati numerici per effettuare previsioni e classificare comandi vocali.

L'utilizzo di Brain.js permette di comprendere in modo concreto alcuni dei principi fondamentali dell'apprendimento automatico, sperimentando direttamente la creazione, l'addestramento e l'utilizzo di una rete neurale.

Il progetto è stato sviluppato a scopo didattico nell'ambito delle attività di Tecniche di Progettazione e Applicazioni Informatiche 4.0, con particolare attenzione ai sistemi di intelligenza artificiale.

Autore: Giuseppe Cardillo
Istituto: ITIS Grassi
Anno scolastico: 2017/2018

Progetto didattico – Intelligenza Artificiale, Brain.js e JavaScript.

Questo progetto è stato ** restaurato** a partire da un lavoro sviluppato originariamente nel 2018. Per renderlo nuovamente eseguibile sui browser moderni, sono stati necessari alcuni interventi di adeguamento tecnico rispetto alla versione dell'epoca:

Aggiornamento di Brain.js: Nel codice originale del 2018 il collegamento <script src="https://unpkg.com"></script> caricava la vecchia release 1.x (non più supportata e oggi sostituita automaticamente dalla 2.x su unpkg). La rete neurale (brain.NeuralNetwork) è stata verificata e adattata per girare stabilmente sull'attuale versione 2.x.

