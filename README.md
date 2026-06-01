# Esercizio
Chiedi all'utente che giorno è oggi. Se è "sabato" o "domenica" stampa "Buon weekend!", altrimenti stampa "Buon lavoro".

## Ragionamento

- Leggi il giorno scritto dall'utente
- SE è sabato o domenica
    - stampa "Buon weekend!"
- ALTRIMENTI
    - stampa "Buon lavoro"
    

## Codifica

```js
// DICHIARAZIONE
let day = prompt("Che giorno è oggi?", "sabato");
day = day.trim();
let message;


// LOGICA
if (day === "sabato" || day === "domenica") {
    message = "Buon weekend";
} else {
    message = "Buon lavoro"
}


// OUTPUT
console.log(message);

```