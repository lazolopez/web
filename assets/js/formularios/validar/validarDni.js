/**
 * @file validarDni.js
 * Regla de validación de un DNI o un NIE español.
 *
 * Este archivo solo dice QUÉ es un valor correcto: tiene una sola función,
 * que devuelve el mensaje de error o "" si el valor es correcto.
 * No sabe nada del id ni de la clase del campo: qué campos se validan con
 * esta función lo decide la tabla VALIDACIONES de inscripcion.js.
 *
 * Las operaciones auxiliares (leer el campo, comprobar la longitud, separar
 * el número de la letra y calcular la letra esperada) están en utils.js.
 *
 * Es un módulo (se carga con type="module" o con import): funciona siempre
 * en modo estricto, así que no hace falta escribir "use strict".
 */

import { leer, estaVacio, longitudCorrecta, calcularMinimo, calcularMaximo, crearMensajeLongitud, separarDni, calcularLetraDni } from "./utils.js";

/**
 * Valida un DNI (8 números y una letra) o un NIE (X, Y o Z, 7 números y una letra).
 *
 * Comprueba, en este orden:
 * 1. si está vacío: error si el campo es obligatorio; correcto si es opcional;
 * 2. que la longitud esté entre minlength y maxlength (los límites los
 *    calculan calcularMinimo y calcularMaximo a partir del campo);
 * 3. que tenga el formato de un DNI o de un NIE (lo decide separarDni, que
 *    devuelve null si no encaja);
 * 4. que la letra final corresponda al número (la calcula calcularLetraDni).
 *
 * Se detiene en el primer error encontrado, por lo que solo devuelve un
 * mensaje cada vez. Comprueba que el documento sea coherente (formato y letra
 * de control), no que exista ni que pertenezca a una persona real.
 *
 * @param {HTMLInputElement} campo - Campo del formulario.
 * @returns {string} El mensaje del primer error, o "" si el campo es correcto.
 * @example
 * // campo.value = "12345678Z"
 * validarDni(campo); // ""
 * // campo.value = "X1234567L" (NIE)
 * validarDni(campo); // ""
 * // campo.value = "12345678A"
 * validarDni(campo); // "la letra no corresponde a ese número: revisa el número y la letra"
 * // campo.value = "123456789" (con minlength="9" y maxlength="9")
 * validarDni(campo); // "debe ser un DNI (8 números y una letra) o un NIE (X, Y o Z, 7 números y una letra"
 */
export function validarDni(campo) {
    const texto = leer(campo);
    const minimo = calcularMinimo(campo);
    const maximo = calcularMaximo(campo);

    let partes;

    if (campo.required && estaVacio(texto)) {
        return "campo obligatorio";
    }

    if (estaVacio(texto)) {
        return ""; // opcional y vacío: no hay nada más que comprobar
    }

    if (!longitudCorrecta(texto, minimo, maximo)) {
        return crearMensajeLongitud(minimo, maximo);
    }

    partes = separarDni(texto);

    console.log("Validar DNI");
    console.log(`DNI: ${texto} | partes = ${partes}`);
    console.log(partes);

    if (partes === null) {
        return "debe ser un DNI (8 números y una letra) o un NIE (X, Y o Z, 7 números y una letra";
    }
    if (partes.letra !== calcularLetraDni(partes.numero)) {
        return "la letra no corresponde a ese número: revisa el número y la letra";
    }

    return "";
}
