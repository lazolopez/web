import { multiplicar, PI } from "../comun/calculos.js";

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
export function iniciar() {
    pedirRadioCircunferencia();
}
