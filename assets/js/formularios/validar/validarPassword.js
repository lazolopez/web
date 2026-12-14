/**
 * @file validarPassword.js
 * Regla de validación de una contraseña.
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
 * Valida una contraseña.
 *
 * Comprueba, en este orden:
 * 1. si está vacía: error si el campo es obligatorio; correcto si es opcional;
 * 2. que la longitud esté entre minlength y maxlength (los límites los
 *    calculan calcularMinimo y calcularMaximo a partir del campo);
 * 3. que contenga al menos una letra mayúscula;
 * 4. que contenga al menos una letra minúscula;
 * 5. que contenga al menos un número;
 * 6. que contenga al menos un carácter especial.
 *
 * Se detiene en el primer error encontrado, por lo que solo devuelve un
 * mensaje cada vez. Comprueba la composición de la contraseña, no su
 * fortaleza real (por ejemplo, "Abcd1234!" se acepta aunque sea débil).
 *
 * @param {HTMLInputElement} campo - Campo del formulario.
 * @returns {string} El mensaje del primer error, o "" si el campo es correcto.
 * @example
 * // campo.value = "Segura#2024"
 * validarPassword(campo); // ""
 * // campo.value = "segura#2024"
 * validarPassword(campo); // "El campo debe tener al menos una mayuscula"
 * // campo.value = "Segura2024"
 * validarPassword(campo); // "El campo debe tener al menos un caracter especial"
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
