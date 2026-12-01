const URL_API = "https://jsonplaceholder.typicode.com/users/1/todos";

// Función para consultar las tareas de la API.
export async function obtenerTareas() {

    let respuesta;

    try {
        respuesta = await fetch(URL_API);
    } catch (error) {
        throw new Error("No se pudo conectar con la API.");
    }

    // Verificar el estado de la respuesta HTTP.
    if (!respuesta.ok) {
        throw new Error("Error HTTP: " + respuesta.status);
    }

    let datos;

    try {
        datos = await respuesta.json();
    } catch (error) {
        throw new Error("La respuesta no contiene un JSON válido.");
    }

    // Validar que la respuesta sea un arreglo.
    if (!Array.isArray(datos)) {
        throw new Error("La respuesta tiene una estructura incorrecta.");
    }

    if (datos.length === 0) {
        throw new Error("No se encontraron tareas.");
    }

    // Validar los campos que necesita la aplicación.
    const datosInvalidos = datos.some(tarea =>
        !tarea ||
        typeof tarea.id !== "number" ||
        typeof tarea.title !== "string" ||
        typeof tarea.completed !== "boolean"
    );

    if (datosInvalidos) {
        throw new Error("Las tareas contienen datos incorrectos.");
    }

    return datos;
}