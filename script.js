// BANCO DE PREGUNTAS
const preguntas = [
    {
        pregunta: "¿Quién es considerado el padre de la genética?",
        opciones: [
            "Charles Darwin",
            "Gregor Mendel",
            "Louis Pasteur",
            "James Watson"
        ],
        correcta: 1,
        explicacion: "Gregor Mendel es considerado el padre de la genética por sus experimentos con plantas de guisantes, mediante los cuales descubrió patrones de herencia."
    },
    {
        pregunta: "¿Qué es un gen?",
        opciones: [
            "Una célula del organismo",
            "Un tipo de proteína",
            "Un segmento de ADN que contiene información hereditaria",
            "Un órgano del cuerpo"
        ],
        correcta: 2,
        explicacion: "Un gen es una secuencia de ADN que contiene información para producir un producto funcional, como una proteína o un ARN."
    },
    {
        pregunta: "¿Qué establece la primera ley de Mendel?",
        opciones: [
            "Ley de la uniformidad",
            "Ley de la evolución",
            "Ley de la mutación",
            "Ley de la selección natural"
        ],
        correcta: 0,
        explicacion: "La primera ley establece que al cruzar dos individuos de líneas puras con características opuestas, la primera generación filial (F1) será uniforme."
    },
    {
        pregunta: "¿Qué representa el genotipo?",
        opciones: [
            "Las características visibles",
            "La composición genética de un organismo",
            "El ambiente donde vive",
            "El tamaño de un organismo"
        ],
        correcta: 1,
        explicacion: "El genotipo es la composición genética de un organismo, es decir, los alelos que posee para uno o varios genes."
    },
    {
        pregunta: "Si A es dominante y a es recesivo, ¿qué característica expresa un individuo Aa?",
        opciones: [
            "La característica recesiva",
            "Ambas características siempre",
            "La característica dominante",
            "Ninguna característica"
        ],
        correcta: 2,
        explicacion: "El alelo dominante A se expresa en el individuo heterocigoto Aa, mientras que el alelo recesivo queda enmascarado."
    },
    {
        pregunta: "¿Qué establece la segunda ley de Mendel?",
        opciones: [
            "Ley de la uniformidad",
            "Ley de la segregación",
            "Ley de la evolución",
            "Ley de la adaptación"
        ],
        correcta: 1,
        explicacion: "La segunda ley establece que los dos alelos de un gen se separan durante la formación de los gametos, de modo que cada gameto recibe uno."
    },
    {
        pregunta: "¿Qué es un individuo homocigoto?",
        opciones: [
            "Uno que posee dos alelos iguales para un gen",
            "Uno que posee dos alelos diferentes",
            "Uno que no posee genes",
            "Uno que tiene solamente un cromosoma"
        ],
        correcta: 0,
        explicacion: "Un individuo homocigoto tiene dos alelos iguales para un gen. Por ejemplo, AA o aa."
    },
    {
        pregunta: "En un cruce Aa × Aa, ¿cuál es la proporción genotípica esperada?",
        opciones: [
            "1 AA : 1 aa",
            "3 AA : 1 aa",
            "1 AA : 2 Aa : 1 aa",
            "2 AA : 2 aa"
        ],
        correcta: 2,
        explicacion: "El cuadro de Punnett permite obtener 1 AA, 2 Aa y 1 aa. Por eso, la proporción genotípica es 1:2:1."
    },
    {
        pregunta: "¿Qué establece la tercera ley de Mendel?",
        opciones: [
            "Que todos los genes son dominantes",
            "La distribución independiente de diferentes pares de alelos",
            "Que los organismos no heredan características",
            "Que los genes desaparecen"
        ],
        correcta: 1,
        explicacion: "La tercera ley describe la distribución independiente de los alelos de distintos genes durante la formación de gametos, cuando estos genes no están ligados."
    },
    {
        pregunta: "Si se cruzan dos individuos Aa y el alelo A es dominante, ¿qué probabilidad hay de obtener un descendiente con fenotipo recesivo?",
        opciones: [
            "100 %",
            "75 %",
            "50 %",
            "25 %"
        ],
        correcta: 3,
        explicacion: "En el cruce Aa × Aa, los genotipos posibles son AA, Aa, Aa y aa. Solo aa expresa el fenotipo recesivo: 1 de 4, equivalente al 25 %."
    }
];

// VARIABLES DEL JUEGO
let indice = 0;
let puntaje = 0;
let respondida = false;

// INICIAR JUEGO
function iniciarJuego() {
    indice = 0;
    puntaje = 0;

    document.getElementById("inicio").classList.add("oculto");
    document.getElementById("resultado").classList.add("oculto");
    document.getElementById("juego").classList.remove("oculto");

    mostrarPregunta();
}

// MOSTRAR PREGUNTA
function mostrarPregunta() {
    respondida = false;

    const actual = preguntas[indice];

    document.getElementById("progreso").textContent =
        `Pregunta ${indice + 1} de ${preguntas.length}`;

    document.getElementById("pregunta").textContent =
        actual.pregunta;

    document.getElementById("explicacion").classList.add("oculto");
    document.getElementById("siguiente").classList.add("oculto");

    const contenedor = document.getElementById("opciones");
    contenedor.innerHTML = "";

    actual.opciones.forEach((opcion, i) => {
        const boton = document.createElement("button");

        boton.textContent = opcion;
        boton.className = "opcion";

        boton.addEventListener("click", () => {
            verificarRespuesta(i, boton);
        });

        contenedor.appendChild(boton);
    });
}

// VERIFICAR RESPUESTA
function verificarRespuesta(seleccion, botonSeleccionado) {
    if (respondida) return;

    respondida = true;

    const actual = preguntas[indice];
    const botones = document.querySelectorAll(".opcion");

    botones.forEach(boton => {
        boton.disabled = true;
    });

    if (seleccion === actual.correcta) {
        puntaje++;
        botonSeleccionado.classList.add("correcta");
    } else {
        botonSeleccionado.classList.add("incorrecta");
        botones[actual.correcta].classList.add("correcta");
    }

    const explicacion = document.getElementById("explicacion");

    explicacion.textContent =
        (seleccion === actual.correcta ? "¡Correcto! " : "Incorrecto. ") +
        actual.explicacion;

    explicacion.classList.remove("oculto");

    const siguiente = document.getElementById("siguiente");

    siguiente.textContent =
        indice === preguntas.length - 1
            ? "Ver resultados"
            : "Siguiente pregunta";

    siguiente.classList.remove("oculto");
}

// SIGUIENTE PREGUNTA
function siguientePregunta() {
    indice++;

    if (indice < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultados();
    }
}

// MOSTRAR RESULTADOS
function mostrarResultados() {
    document.getElementById("juego").classList.add("oculto");
    document.getElementById("resultado").classList.remove("oculto");

    const mensaje =
        puntaje === 10 ? "¡Excelente dominio de la genética!" :
        puntaje >= 7 ? "¡Muy bien! Tienes buenos conocimientos." :
        puntaje >= 5 ? "¡Buen intento! Sigue aprendiendo." :
        "¡Sigue practicando! Cada intento es una oportunidad para aprender.";

    document.getElementById("puntaje").textContent =
        `Obtuviste ${puntaje} de 10 puntos. ${mensaje}`;
}

// VOLVER A JUGAR
function reiniciarJuego() {
    document.getElementById("resultado").classList.add("oculto");
    iniciarJuego();
}
