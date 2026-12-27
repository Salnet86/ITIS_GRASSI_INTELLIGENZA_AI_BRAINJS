🧠 Brain.js – Riconoscimento dei colori con rete neurale
📌 Descrizione
Questo progetto utilizza Brain.js, una libreria JavaScript per creare e addestrare reti neurali.

L'obiettivo è realizzare una piccola intelligenza artificiale capace di riconoscere i colori attraverso i loro valori RGB e spostare automaticamente un quadratino nella posizione corrispondente.

La rete neurale impara a distinguere tre colori:

🔴 Rosso
🟢 Verde
🔵 Blu
⚙️ Tecnologie utilizzate
HTML – struttura della pagina.
CSS – grafica e animazioni.
JavaScript – logica del programma.
Brain.js – creazione e addestramento della rete neurale.
🧠 Come funziona la rete neurale?
La rete neurale utilizza tre valori numerici come input:

R = Rosso
G = Verde
B = Blu
Ogni valore RGB viene normalizzato tra 0 e 1.

Per esempio:


js
{
  r: 1,
  g: 0,
  b: 0
}
Rappresenta il colore rosso.

La rete neurale riceve questi tre valori e cerca di classificare il colore in una delle tre categorie.

📚 Addestramento
Il programma crea automaticamente 1500 esempi di addestramento:

500 esempi di rosso.
500 esempi di verde.
500 esempi di blu.
Ogni esempio contiene:

I valori RGB in ingresso.
Il colore corretto in uscita.
Brain.js utilizza questi esempi per imparare le relazioni tra i valori RGB e le categorie dei colori.

La rete utilizza due livelli nascosti con 8 neuroni ciascuno.

🎮 Funzionamento del programma
All'avvio viene creata la rete neurale.
Vengono generati gli esempi di addestramento.
Brain.js addestra la rete.
L'utente clicca su Genera colore.
Il programma genera un colore RGB casuale.
La rete neurale analizza il colore.
Il modello restituisce una previsione.
Il quadratino si sposta nella zona del colore riconosciuto.
📊 Output della rete
La rete restituisce tre valori:


js
{
  rosso: 0.95,
  verde: 0.03,
  blu: 0.02
}
Il programma sceglie il valore più alto.

In questo esempio il risultato è ROSSO, perché 0.95 è il valore maggiore.

🚀 Come avviare il progetto
Non è necessario installare Node.js o Python.

Crea una cartella chiamata brainjs-color-ai.
Crea al suo interno un file index.html.
Inserisci il codice del progetto.
Apri il file con un browser.
Clicca su Genera colore.
Brain.js viene caricato tramite CDN:

<script src="https://cdn.jsdelivr.net/npm/brain.js"></script>
È quindi necessaria una connessione Internet per caricare la libreria.

🎯 Obiettivo didattico
Questo progetto dimostra in modo semplice come funziona una rete neurale artificiale.

Permette di comprendere:

Come vengono utilizzati i dati di addestramento.
Cosa sono input e output.
Come una rete neurale effettua una previsione.
Come utilizzare Brain.js con JavaScript.
Come collegare una previsione AI a un'azione grafica.
🔮 Possibili miglioramenti
In futuro il progetto potrebbe essere ampliato con:

Riconoscimento di più colori.
Un sistema di addestramento interattivo.
Una modalità per testare l'accuratezza.
Una rete neurale che impara direttamente dai colori scelti dall'utente.
Riconoscimento dei colori tramite webcam.
Progetto didattico realizzato con JavaScript e Brain.js.


Questo progetto è stato ** restaurato** a partire da un lavoro sviluppato originariamente nel 2018. Per renderlo nuovamente eseguibile sui browser moderni, sono stati necessari alcuni interventi di adeguamento tecnico rispetto alla versione dell'epoca:

Aggiornamento di Brain.js: Nel codice originale del 2018 il collegamento <script src="https://unpkg.com"></script> caricava la vecchia release 1.x (non più supportata e oggi sostituita automaticamente dalla 2.x su unpkg). La rete neurale (brain.NeuralNetwork) è stata verificata e adattata per girare stabilmente sull'attuale versione 2.x.



