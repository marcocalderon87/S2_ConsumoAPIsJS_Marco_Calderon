// Transformar las tareas recibidas de la API.
export function transformarTareas(datos) {

    return datos.map(tarea => {

        const { title, completed, ...otrosDatos } = tarea;

        return {
            id: otrosDatos.id,
            titulo: title,
            estado: completed ? "Completada" : "Pendiente"
        };

    });
}

// Filtrar las tareas según su estado.
export function filtrarTareas(tareas, filtro) {

    if (filtro === "pendientes") {
        return tareas.filter(tarea =>
            tarea.estado === "Pendiente"
        );
    }

    if (filtro === "completadas") {
        return tareas.filter(tarea =>
            tarea.estado === "Completada"
        );
    }

    return [...tareas];
}

// Calcular el resumen de las tareas.
export function calcularResumen(tareas) {

    const completadas = tareas.reduce((total, tarea) => {

        if (tarea.estado === "Completada") {
            return total + 1;
        }

        return total;

    }, 0);

    return {
        total: tareas.length,
        pendientes: tareas.length - completadas,
        completadas: completadas
    };
}