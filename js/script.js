let intentos = 0;

const preguntas = [

    "¿Segura, amor? 🥺",

    "¿Lo pensaste bien? 👀",

    "¡Pero si hasta hice una página para ti! 😂",

    "¿Y si te invito a comer? 🍕",

    "¿Ni con un pollito a la brasa? 😭",

    "¿Y si prometo darte muchos besitos? 😘",

    "¡Mi corazón está sufriendo! 💔",

    "¿Y si te regalo flores? 🌹",

    "¿Ni porque soy tu programador favorito? 💻",

    "Amor, piénsalo otra vez 🥹",

    "¿Y si te doy mi comida también? 😂",

    "¡Ya no sé cómo convencerte! 😭",

    "¿Me das otra oportunidad? ❤️"

];

// Cuando presiona NO

function rechazar() {

    const pregunta = document.getElementById("pregunta");
    const botonSi = document.getElementById("btnSi");

    pregunta.textContent =
        preguntas[intentos % preguntas.length];

    intentos++;

    // Aumentar el tamaño del botón SI

    let tamaño = 18 + Math.min(intentos, 7) * 3;

    botonSi.style.fontSize = tamaño + "px";
}

// Cuando presiona SI

function aceptar() {

    document.getElementById("pregunta").textContent =
        "¡SÍÍÍÍÍÍÍ, MI AMOR! ❤️💍";

    document.getElementById("botones").style.display =
        "none";

    const mensaje = document.getElementById("mensaje");

    mensaje.textContent =
        "Te elegiría hoy, mañana y todos los días de mi vida. " +
        "Gracias por ser parte de mi felicidad. " +
        "¡Te amo muchísimo, Camila! ❤️";

    mensaje.classList.add("celebracion");

    // Lanzar muchos corazones

    for (let i = 0; i < 100; i++) {

        setTimeout(crearCorazon, i * 40);

    }
}

// Crear corazones animados

function crearCorazon() {

    const corazon = document.createElement("span");

    corazon.classList.add("corazon");

    const simbolos = ["♥", "♡", "❤", "💗", "💖"];

    corazon.textContent =
        simbolos[Math.floor(Math.random() * simbolos.length)];

    corazon.style.left =
        Math.random() * 100 + "%";

    corazon.style.fontSize =
        Math.random() * 30 + 15 + "px";

    corazon.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    corazon.style.animationDelay =
        Math.random() * 2 + "s";

    document.getElementById("corazones").appendChild(corazon);

    setTimeout(() => {

        corazon.remove();

    }, 13000);
}

// Corazones flotando constantemente

setInterval(crearCorazon, 500);