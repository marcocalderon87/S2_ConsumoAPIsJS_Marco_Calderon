// Mostrar mensajes en la interfaz.
export function mostrarMensaje(texto, tipo) {

    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = texto;

    mensaje.classList.remove("exito", "error", "info");
    mensaje.classList.add(tipo);
}

// Mostrar las tareas dentro de la tabla.
export function mostrarTareas(tareas) {

    const lista = document.getElementById("listaTareas");

    // Limpiar los datos anteriores.
    lista.textContent = "";

    if (tareas.length === 0) {

        const fila = document.createElement("tr");
        const celda = document.createElement("td");

        celda.colSpan = 3;
        celda.textContent = "No hay tareas para mostrar.";

        fila.appendChild(celda);
        lista.appendChild(fila);

        return;
    }

    tareas.forEach(tarea => {

        const fila = document.createElement("tr");

        const id = document.createElement("td");
        id.textContent = tarea.id;

        const titulo = document.createElement("td");
        titulo.textContent = tarea.titulo;

        const estado = document.createElement("td");
        estado.textContent = tarea.estado;

        if (tarea.estado === "Completada") {
            estado.classList.add("completada");
        } else {
            estado.classList.add("pendiente");
        }

        fila.appendChild(id);
        fila.appendChild(titulo);
        fila.appendChild(estado);

        lista.appendChild(fila);
    });
}

// Actualizar los contadores.
export function mostrarResumen(resumen) {

    document.getElementById("total").textContent =
        resumen.total;

    document.getElementById("pendientes").textContent =
        resumen.pendientes;

    document.getElementById("completadas").textContent =
        resumen.completadas;
}