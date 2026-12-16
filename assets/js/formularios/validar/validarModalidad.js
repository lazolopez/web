import { estaVacio } from "./utils.js";
/**
 * @type {string}
 */

export const NIVEL_AVANZADO = "2";
/**
 * @type {string}
 */

export const MODALIDAD_TELEFORMACIÓN = "3";

/**
 * @param {HTMLInputElement} formulario - formulario de inscripción.
 * @returns {string} "0", "1", "2" o si no hay ningún nivel marcado.
 * @example
 * // marcado #nivel-2 (Avanzado)
 * leerNivel(formulario); // "2"
 */

export function leerNivel(formulario) {
    console.log("Formulario: \n");
    console.log(formulario);

    const marcado = formulario.querySelector('input[name="nivel"]:checked');

    console.log("marcado: \n");
    console.log(marcado);

    if (marcado === null) {
        return "";
    }

    return marcado.value;
}

/**
 * Valida la modalidad del curso.
 *
 * Comprueba, en este orden:
 * 1. que antes se haya elegido el nivel de conocimientos;
 * 2. que se haya elegido una modalidad, si el campo es obligatorio (required);
 * 3. que no se haya elegido Teleformación con el nivel Avanzado.
 *
 * campo.form es el formulario al que pertenece el campo: así se lee el nivel
 * sin buscar el formulario por su id.
 *
 * @param {HTMLInputElement} campo - Campo del formulario.
 * @returns {string} El mensaje del primer error o "" si es correcta
 * @example
 * // sin nivel marcado
 * validarModalidad(campo); // "elige antes tu nivel de conocimientos"
 * // nivel = "2" (Avanzado), modalidad = "3" (Teleformación)
 * validarModalidad(campo); // "con nivel avanzado no se puede elegir teleformación"
 * // nivel = "1" (Intermedio), modalidad = "3" (Teleformación)
 * validarModalidad(campo); // ""
 */
export function validarModalidad(campo) {
    console.log("campo: \n");
    console.log(campo);

    const nivel = leerNivel(campo.form);

    const modalidad = campo.value;

    if (estaVacio(nivel)) {
        return "elige tu nivel de conociminetos";
    }

    if (campo.required && estaVacio(modalidad)) {
        return "campo obligatorio";
    }

    if (nivel === NIVEL_AVANZADO && modalidad === MODALIDAD_TELEFORMACIÓN) {
        return "con nivel avanzado no se puede elegir teleformación";
    }

    return "";
}
