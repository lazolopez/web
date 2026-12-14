/**
 * @file validarEmail.js
 * Regla de validación de un correo electrónico.
 *
 * Este archivo solo dice QUÉ es un valor correcto: tiene una sola función,
 * que devuelve el mensaje de error o "" si el valor es correcto.
 * No sabe nada del id ni de la clase del campo: qué campos se validan con
 * esta función lo decide la tabla VALIDACIONES de inscripcion.js.
 *
 * Es un módulo (se carga con type="module" o con import): funciona siempre
 * en modo estricto, así que no hace falta escribir "use strict".
 */

import { leer, estaVacio, longitudCorrecta, calcularMinimo, calcularMaximo, crearMensajeLongitud, PATRON_MAYUSCULAS, PATRON_MINISCULAS, PATRON_NUMERO, PATRON_ESPECIAL } from "./utils.js";

/**
 * Valida un correo electrónico.
 *
 * Comprueba, en este orden:
 * 1. si está vacío: error si el campo es obligatorio; correcto si es opcional;
 * 2. que la longitud esté entre minlength y maxlength (sin maxlength, 255);
 * 3. que tenga la forma algo@algo.algo, sin espacios.
 *
 * Comprueba la forma, no que el correo exista.
 *
 * @param {HTMLInputElement} campo - Campo del formulario.
 * @returns {string} El mensaje del primer error, o "" si el campo es correcto.
 * @example
 * // campo.value = "ana@correo.es"
 * validarEmail(campo); // ""
 * // campo.value = "ana@correo"
 * validarEmail(campo); // "debe tener la forma nombre@dominio.es"
 */
export function validarPassword(campo) {
    const texto = leer(campo);
    const minimo = calcularMinimo(campo);
    const maximo = calcularMaximo(campo);

    if (campo.required && estaVacio(texto)) {
        return "campo obligatorio";
    }

    if (estaVacio(texto)) {
        return ""; // opcional y vacío: no hay nada más que comprobar
    }

    if (!longitudCorrecta(texto, minimo, maximo)) {
        return crearMensajeLongitud(minimo, maximo);
    }

    if (!PATRON_MAYUSCULAS.test(texto)) {
        return "El campo debe tener al menos una mayuscula";
    }
    if (!PATRON_MINISCULAS.test(texto)) {
        return "El campo debe tener al menos una minuscula";
    }
    if (!PATRON_NUMERO.test(texto)) {
        return "El campo debe tener al menos un numero";
    }
    if (!PATRON_ESPECIAL.test(texto)) {
        return "El campo debe tener al menos un caracter especial";
    }

    return "";
}
