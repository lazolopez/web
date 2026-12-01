function generarUsuario({ nombre, apellido }) {
    const nombreLimpio = nombre.trim();
    const apellidoLimpio = apellido.trim();

    const iniciarNombre = nombreLimpio.charAt(0);
    const iniciarApellido = apellidoLimpio.charAt(0);

    const iniciales = `${iniciarNombre}.${iniciarApellido}.`.toUpperCase();

    const apellidoJunto = apellidoLimpio.replaceAll(" ", "");

    const usuario = `${iniciarNombre}${apellidoJunto}`.toLocaleLowerCase();

    const longitudNombre = usuario.length;

    return { iniciales, usuario, longitudNombre };
}

// Paso 2,- iniciar y buscar el formulario en el DOM
export function iniciar() {
    const formUsuario = document.querySelector("#formUsuario");
    const salidaUsuario = formUsuario.querySelector("output");

    let message = "";

    // Paso 3.- A la escucha de enviar el formulario
    formUsuario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const datos = new FormData(formUsuario);

        // Paso 4.- Leer lo introducido en el formulario
        const nombre = datos.get("usuarioNombre");
        const apellido = datos.get("usuarioApellido");

        const resultado = generarUsuario({ nombre, apellido });

        message = `Iniciales: ${resultado.iniciales}`;
        message += ` | `;
        message += `Usuario: ${resultado.usuario}`;
        message += ` | `;
        message += `Longitud: ${resultado.longitudNombre}`;

        salidaUsuario.value = message;
    });
}
