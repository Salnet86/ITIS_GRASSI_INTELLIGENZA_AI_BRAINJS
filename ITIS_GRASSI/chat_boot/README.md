MINERVA AI – Intelligenza Artificiale e reti neurali
Progetto didattico – ITIS Grassi

Anni di riferimento: 2017–2018

1. Introduzione

MINERVA AI è un progetto sperimentale di Intelligenza Artificiale sviluppato con finalità didattiche, ispirato alle attività di studio e sperimentazione svolte durante le lezioni di Intelligenza Artificiale presso l'ITIS Grassi 

L'obiettivo del progetto è avvicinare gli studenti al mondo dell'intelligenza artificiale attraverso la realizzazione di un semplice chatbot, capace di interagire con l'utente mediante un'interfaccia web.

MINERVA rappresenta un primo esempio di sistema intelligente basato sull'apprendimento automatico (Machine Learning) e sull'utilizzo di reti neurali artificiali.

Il progetto utilizza tecnologie web standard, come HTML, CSS e JavaScript, insieme alla libreria Brain.js.

2. Obiettivi didattici

Il progetto nasce con i seguenti obiettivi:

Comprendere i principi fondamentali dell'Intelligenza Artificiale.
Introdurre il concetto di rete neurale artificiale.
Conoscere le basi del Machine Learning.
Sperimentare l'apprendimento automatico attraverso esempi testuali.
Realizzare un'interfaccia conversazionale.
Comprendere il rapporto tra dati, addestramento e risultati prodotti da un modello.
Utilizzare JavaScript per integrare un modello di Intelligenza Artificiale in una pagina web.

L'attività permette di passare dalla teoria alla pratica, osservando direttamente il comportamento di una rete neurale.

3. Tecnologie utilizzate

Il progetto utilizza:

Tecnologia	Funzione
HTML5	Struttura della pagina web
CSS3	Grafica e interfaccia utente
JavaScript	Logica applicativa
Brain.js	Libreria per reti neurali
LSTM	Architettura ricorrente per l'elaborazione di sequenze
JSON	Memorizzazione dei dati di addestramento
4. Architettura del progetto

MINERVA è composta da quattro elementi principali:

Interfaccia grafica: permette all'utente di scrivere messaggi e visualizzare le risposte.
Motore neurale: utilizza Brain.js per creare una rete neurale di tipo LSTM.
Dataset: contiene gli esempi testuali utilizzati per addestrare la rete.
Motore conversazionale: riceve il messaggio dell'utente e genera una risposta attraverso il modello addestrato.
5. Funzionamento dell'Intelligenza Artificiale

Il cuore del progetto è rappresentato dalla seguente istruzione:

const net = new brain.recurrent.LSTM();

Questa istruzione crea una rete neurale ricorrente di tipo LSTM (Long Short-Term Memory).

Le reti LSTM sono progettate per elaborare sequenze di dati e mantenere informazioni utili durante l'elaborazione.

Nel progetto vengono utilizzate per sperimentare la generazione di risposte testuali.

Fase 1 – Caricamento dei dati

Il programma carica il file esterno:

dataset.json

Il dataset contiene gli esempi necessari all'addestramento della rete neurale.

Fase 2 – Addestramento

Il modello viene addestrato attraverso:

net.train(data, { iterations: 200 });

Il parametro iterations indica il numero di iterazioni di addestramento richieste.

Durante questa fase la rete elabora gli esempi disponibili e modifica i propri parametri interni per apprendere le regolarità presenti nei dati.

Fase 3 – Interazione

Quando l'utente inserisce un messaggio, MINERVA riceve il testo e lo converte in lettere minuscole:

testo.toLowerCase()

Successivamente il messaggio viene elaborato dalla rete neurale:

net.run(testo.toLowerCase())

Il risultato viene visualizzato nell'interfaccia della chat.

Fase 4 – Risposta

Se il modello non è ancora pronto, il programma visualizza:

"Minerva sta imparando..."

Se non viene prodotta una risposta, viene mostrato un messaggio alternativo.

6. Interfaccia grafica

L'interfaccia è stata progettata per essere semplice e immediata.

Le principali caratteristiche sono:

Sfondo con gradiente verde e blu.
Pannello centrale con tema scuro.
Nome MINERVA nella parte superiore.
Area dedicata alla conversazione.
Messaggi dell'utente allineati a destra.
Risposte dell'intelligenza artificiale allineate a sinistra.
Campo di testo per inserire le domande.

L'invio del messaggio avviene premendo il tasto INVIO.

7. Organizzazione dei file

La struttura prevista del progetto è:

text
MINERVA-AI/
│
├── index.html
├── dataset.json
└── README.md

index.html: contiene l'interfaccia e il codice JavaScript.
dataset.json: contiene gli esempi per l'addestramento.
README.md: documenta il progetto e il suo funzionamento.
8. Significato didattico del progetto

MINERVA AI costituisce un'esperienza introduttiva allo studio delle reti neurali artificiali.

Attraverso questo progetto gli studenti possono comprendere che un sistema di Intelligenza Artificiale non funziona necessariamente attraverso risposte scritte manualmente, ma può utilizzare un modello addestrato su un insieme di esempi.

Il progetto permette inoltre di affrontare alcuni concetti fondamentali:

Apprendimento supervisionato.
Reti neurali artificiali.
Elaborazione del linguaggio naturale.
Sequenze testuali.
Addestramento di un modello.
Generazione automatica di risposte.

È importante precisare che MINERVA è un prototipo didattico: non possiede la comprensione del linguaggio umano e la qualità delle risposte dipende dai dati utilizzati per l'addestramento.

9. Collegamento con le lezioni di Intelligenza Artificiale 2017–2018

Il progetto si inserisce nel percorso didattico dedicato all'esplorazione delle nuove tecnologie informatiche e delle prime applicazioni pratiche delle reti neurali.

L'esperienza ha lo scopo di dimostrare come sia possibile costruire un semplice sistema conversazionale utilizzando strumenti accessibili e tecnologie open source.

L'utilizzo di Brain.js consente di sperimentare direttamente alcuni meccanismi dell'apprendimento automatico, senza dover implementare da zero gli algoritmi matematici delle reti neurali.

10. Possibili sviluppi futuri

Il progetto può essere ampliato attraverso:

Aumento degli esempi presenti nel dataset.
Introduzione di nuove categorie di domande e risposte.
Miglioramento del sistema di gestione della conversazione.
Salvataggio della cronologia dei messaggi.
Introduzione di un sistema di riconoscimento delle intenzioni.
Realizzazione di un'interfaccia vocale.
Integrazione con servizi esterni di Intelligenza Artificiale.
11. Conclusioni

MINERVA AI rappresenta un esempio di sperimentazione didattica nell'ambito dell'Intelligenza Artificiale.

Il progetto dimostra come HTML, CSS, JavaScript e Brain.js possano essere utilizzati insieme per realizzare un semplice chatbot basato su una rete neurale ricorrente.

L'esperienza didattica dell'ITIS Grassi, riferita agli anni 2017 e 2018, costituisce il contesto formativo nel quale collocare questo percorso di avvicinamento alle tecnologie dell'apprendimento automatico.

MINERVA – Un primo passo verso lo studio e la sperimentazione dell'Intelligenza Artificiale.

Progetto didattico: MINERVA AI
Ambito: Intelligenza Artificiale, Machine Learning e reti neurali
Istituto: ITIS Grassi
Periodo di riferimento: 2017–2018


Questo progetto è stato ** restaurato** a partire da un lavoro sviluppato originariamente nel 2018. Per renderlo nuovamente eseguibile sui browser moderni, sono stati necessari alcuni interventi di adeguamento tecnico rispetto alla versione dell'epoca:

Aggiornamento di Brain.js: Nel codice originale del 2018 il collegamento <script src="https://unpkg.com"></script> caricava la vecchia release 1.x (non più supportata e oggi sostituita automaticamente dalla 2.x su unpkg). La rete neurale (brain.NeuralNetwork) è stata verificata e adattata per girare stabilmente sull'attuale versione 2.x.

