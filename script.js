
const jugadores = [
    { nombre: "Kylian Mbappé", valor: 200, foto: "mbappe5.png" },
    { nombre: "Erling Haaland", valor: 180, foto: "haaland5.png" },
    { nombre: "Lamine Yamal", valor: 120, foto: "yamal2.png" },
    { nombre: "Ousmane Dembélé", valor: 100, foto: "dembele.png" },
    { nombre: "Vitinha", valor: 90, foto: "vitinha.png" }
];

let jugador1, jugador2;
let puntos = 0;
let jugando = true;

function nuevaRonda() {
    jugador1 = jugadores[Math.floor(Math.random() * jugadores.length)];
    jugador2 = jugadores[Math.floor(Math.random() * jugadores.length)];

    while (jugador1 === jugador2) {
        jugador2 = jugadores[Math.floor(Math.random() * jugadores.length)];
    }

    document.getElementById("foto1").src = jugador1.foto;
    document.getElementById("foto2").src = jugador2.foto;

    document.getElementById("nombre1").textContent = jugador1.nombre;
    document.getElementById("nombre2").textContent = jugador2.nombre;

    document.getElementById("valor1").textContent = "";
    document.getElementById("valor2").textContent = "";
    document.getElementById("resultado").textContent = "";
}

function comprobar(respuesta) {
    if (!jugando) return;

    let correcto;

    // Comparamos el valor del jugador de la derecha con el de la izquierda
    if (jugador2.valor > jugador1.valor) {
        correcto = respuesta === "mayor";
    } else if (jugador2.valor < jugador1.valor) {
        correcto = respuesta === "menor";
    } else {
        correcto = respuesta === "igual";
    }

    document.getElementById("valor1").textContent =
        "€" + jugador1.valor + " millones";

    document.getElementById("valor2").textContent =
        "€" + jugador2.valor + " millones";

    if (correcto) {
        puntos++;
        document.getElementById("puntos").textContent = "Puntos: " + puntos;
        document.getElementById("resultado").textContent = "¡Correcto!";

        jugando = false;
        setTimeout(() => {
            jugando = true;
            nuevaRonda();
        }, 1000);
    } else {
        jugando = false;
        document.getElementById("resultado").textContent =
            "Perdiste. Puntos: " + puntos;

        document.getElementById("reiniciar").style.display = "inline-block";
    }
}

function reiniciar() {
    puntos = 0;
    jugando = true;

    document.getElementById("puntos").textContent = "Puntos: 0";
    document.getElementById("reiniciar").style.display = "none";

    nuevaRonda();
}

nuevaRonda();
