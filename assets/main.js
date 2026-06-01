console.log("file js caricato");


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