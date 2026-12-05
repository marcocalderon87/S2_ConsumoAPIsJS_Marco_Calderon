const URL_API =
    "https://jsonplaceholder.typicode.com/users/1/todos";

// Validar la información recibida.
function validarDatos(datos) {

    if (!Array.isArray(datos)) {
        throw new Error(
            "La respuesta tiene una estructura incorrecta."
        );
    }

    if (datos.length === 0) {
        throw new Error("No se encontraron tareas.");
    }

    const invalidos = datos.some(tarea =>
        !tarea ||
        typeof tarea.id !== "number" ||
        typeof tarea.title !== "string" ||
        typeof tarea.completed !== "boolean"
    );

    if (invalidos) {
        throw new Error(
            "Las tareas contienen datos incorrectos."
        );
    }
}

// Consultar las tareas de la API.
export async function obtenerTareas(solicitar = fetch) {

    let respuesta;

    try {

        respuesta = await solicitar(URL_API);

    } catch (error) {

        throw new Error(
            "No se pudo conectar con la API."
        );
    }

    if (!respuesta.ok) {
        throw new Error("Error HTTP: " + respuesta.status);
    }

    let datos;

    try {

        datos = await respuesta.json();

    } catch (error) {

        throw new Error(
            "La respuesta no contiene un JSON válido."
        );
    }

    validarDatos(datos);

    return datos;
}