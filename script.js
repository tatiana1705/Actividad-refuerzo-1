const draggables = document.querySelectorAll(".draggable");
const dropzones = document.querySelectorAll(".dropzone");

let tiempo = 60;

// TEMPORIZADOR
let intervalo = setInterval(() => {
    tiempo--;

    const timer = document.getElementById("timer");
    timer.innerText = "⏳ Tiempo: " + tiempo + "s";

    if (tiempo <= 10) {
        timer.style.color = "#ff4d4d";
        timer.style.fontSize = "24px";
    }

    if (tiempo <= 0) {
        clearInterval(intervalo);
        verificar();
    }

}, 1000);


// DRAG
draggables.forEach(draggable => {

    draggable.addEventListener("dragstart", () => {
        draggable.classList.add("dragging");
    });

    draggable.addEventListener("dragend", () => {
        draggable.classList.remove("dragging");
    });

});


// DROP
dropzones.forEach(zone => {

    zone.addEventListener("dragover", e => {
        e.preventDefault();
    });

    zone.addEventListener("drop", e => {
        e.preventDefault();

        const draggable = document.querySelector(".dragging");

        if (draggable && !zone.querySelector(".draggable")) {
            zone.appendChild(draggable);
        }
    });

});


// VERIFICAR
function verificar() {

    let correctas = 0;
    let incorrectas = 0;

    dropzones.forEach(zone => {

        const concepto = zone.querySelector(".draggable");

        if (concepto) {

            concepto.classList.remove("correct", "incorrect");

            if (concepto.innerText.trim() === zone.dataset.match) {
                concepto.classList.add("correct");
                correctas++;
            } else {
                concepto.classList.add("incorrect");
                incorrectas++;
            }
        }
    });

    document.getElementById("resultado").innerText =
        "Correctas: " + correctas + " | Incorrectas: " + incorrectas;
}


// REINICIAR
function reiniciar() {
    location.reload();
}

