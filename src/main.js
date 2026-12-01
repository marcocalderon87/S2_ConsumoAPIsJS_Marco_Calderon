import { obtenerTareas } from "./api.js";

import {
    transformarTareas,
    filtrarTareas,
    calcularResumen
} from "./utils.js";

import {
    mostrarMensaje,
    mostrarTareas,
    mostrarResumen
} from "./ui.js";

// Arreglo para almacenar las tareas procesadas.
let tareas = [];

// Seleccionar los elementos de la interfaz.
const boton = document.getElementById("btnCargar");
const filtro = document.getElementById("filtro");

// Actualizar la información de la pantalla.
function actualizarPantalla() {

    const tareasFiltradas = filtrarTareas(
        tareas,
        filtro.value
    );

    mostrarTareas(tareasFiltradas);

    const resumen = calcularResumen(tareas);

    mostrarResumen(resumen);
}

// Cargar los datos desde la API.
async function cargarTareas() {

    boton.disabled = true;
    filtro.disabled = true;

    mostrarMensaje("Cargando tareas...", "info");

    try {

        const datos = await obtenerTareas();

        tareas = transformarTareas(datos);

        actualizarPantalla();

        mostrarMensaje(
            "Datos cargados correctamente.",
            "exito"
        );

        filtro.disabled = false;

    } catch (error) {

        tareas = [];

        actualizarPantalla();

        mostrarMensaje(error.message, "error");

    } finally {

        boton.disabled = false;

    }
}

// Eventos de la aplicación.
boton.addEventListener("click", cargarTareas);

filtro.addEventListener("change", actualizarPantalla);