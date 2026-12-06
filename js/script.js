function mostrarMensaje() {

    document.getElementById("mensaje").textContent =
        "Te elegiría hoy, mañana y todos los días de mi vida. ❤️";

    for (let i = 0; i < 25; i++) {
        crearCorazon();
    }
}

function crearCorazon() {

    const corazon = document.createElement("span");

    corazon.classList.add("corazon");

    const simbolos = ["♥", "♡", "❤"];

    corazon.textContent =
        simbolos[Math.floor(Math.random() * simbolos.length)];

    corazon.style.left = Math.random() * 100 + "%";

    corazon.style.fontSize =
        Math.random() * 25 + 15 + "px";

    corazon.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    corazon.style.animationDelay =
        Math.random() * 2 + "s";

    document.getElementById("corazones").appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 13000);
}

setInterval(crearCorazon, 500);