import { sumar, multiplicar, potencia, dividir, raizCuadrada, PI, restar } from "./comun/calculos.js";

function calcularAreaCirculo() {
    let radio = Number(document.querySelector("#radioCirculo").value);
    let message = "El area de un círculo de radio " + radio + " es ";
    let resultado = 0;

    resultado = potencia(radio, 2);
    resultado = multiplicar(PI, resultado);

    message += resultado;

    document.querySelector("#mates-01").textContent = message;
}

function pedirRadioCirculo() {
    let formulario = document.querySelector("#formCirculo");

    formulario.addEventListener("submit", (evento) => {
        // evita que el formulario recargue la página
        evento.preventDefault();
        calcularAreaCirculo();
    });
}

function calcularTeoremaPitagoras() {
    let a = Number(document.querySelector("#catetoA").value);
    let b = Number(document.querySelector("#catetoB").value);
    let message = "La hipotenusa de un triángulo rectánculo de ";
    let resultado = 0;
    let aa = 0;
    let bb = 0;
    let suma = 0;

    aa = potencia(a, 2);
    bb = potencia(b, 2);
    suma = sumar(aa, bb);
    resultado = raizCuadrada(suma);

    message = `message ${a} x ${b} es ${resultado}`;

    document.querySelector("#mates-02").textContent = message;
}

function pedirCatetos() {
    let formulario = document.querySelector("#formPitagoras");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularTeoremaPitagoras();
    });

    formulario.addEventListener("reset", () => {
        document.querySelector("#mates-02").textContent = "";
    });
}

function calcularEcuacionesGrado2() {
    let a = Number(document.querySelector("#ecuacionA").value);
    let b = Number(document.querySelector("#ecuacionB").value);
    let c = Number(document.querySelector("#ecuacionC").value);

    // let d1 = 0;

    let divisor = multiplicar(2, a);
    let d2a = potencia(b, 2);
    let d2b = multiplicar(4, multiplicar(a, c));

    let d2 = restar(d2a, d2b);
    d2 = raizCuadrada(d2);

    let d1 = multiplicar(-1, b);

    let dividendo = sumar(d1, d2);

    let resultado = dividir(dividendo, divisor);

    let message = `x = ${resultado}`;

    document.querySelector("#mates-03").textContent = message;
}

function pedirVariablesEcuacionGrado2() {
    let formulario = document.querySelector("#ecuacion2Grado");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularEcuacionesGrado2();
    });
}

function calcularAreaCircunferencia() {
    let radio = Number(document.querySelector("#radioCircunferencia").value);
    let message = "El area de un círculo de radio " + radio + " es ";
    let resultado = 0;

    resultado = multiplicar(2, multiplicar(PI, radio));

    message += resultado;

    document.querySelector("#mates-04").textContent = message;
}

function pedirRadioCircunferencia() {
    let formulario = document.querySelector("#formCircunferencia");

    formulario.addEventListener("submit", (evento) => {
        // evita que el formulario recargue la página
        evento.preventDefault();
        calcularAreaCircunferencia();
    });
}

pedirRadioCirculo();
pedirCatetos();
calcularTeoremaPitagoras();
pedirVariablesEcuacionGrado2();
pedirRadioCircunferencia();
