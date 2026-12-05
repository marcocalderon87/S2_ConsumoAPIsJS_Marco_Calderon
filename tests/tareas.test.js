import { test } from "node:test";
import assert from "node:assert/strict";

import { obtenerTareas } from "../src/api.js";

import {
    transformarTareas,
    filtrarTareas,
    calcularResumen
} from "../src/utils.js";

// Datos utilizados para las pruebas.
const datos = [
    {
        id: 1,
        title: "Internet",
        completed: false
    },
    {
        id: 2,
        title: "Impresora",
        completed: true
    }
];

const tareas = transformarTareas(datos);

// Simular una respuesta correcta de la API.
const respuesta = datos => async () => ({
    ok: true,
    json: async () => datos
});

// Prueba 1: Transformación e inmutabilidad.
test("Transforma sin modificar los datos originales", () => {

    assert.deepEqual(tareas[0], {
        id: 1,
        titulo: "Internet",
        estado: "Pendiente"
    });

    assert.equal(tareas[1].estado, "Completada");

    assert.deepEqual(datos[0], {
        id: 1,
        title: "Internet",
        completed: false
    });
});

// Prueba 2: Filtrado de tareas.
test("Filtra tareas por estado", () => {

    assert.deepEqual(
        filtrarTareas(tareas, "pendientes"),
        [tareas[0]]
    );

    assert.deepEqual(
        filtrarTareas(tareas, "completadas"),
        [tareas[1]]
    );

    assert.deepEqual(
        filtrarTareas(tareas, "todas"),
        tareas
    );

    assert.notEqual(
        filtrarTareas(tareas, "todas"),
        tareas
    );
});

// Prueba 3: Resumen de tareas.
test("Calcula el resumen", () => {

    assert.deepEqual(calcularResumen(tareas), {
        total: 2,
        pendientes: 1,
        completadas: 1
    });

    assert.deepEqual(calcularResumen([]), {
        total: 0,
        pendientes: 0,
        completadas: 0
    });
});

// Prueba 4: Respuesta correcta.
test("Acepta una respuesta correcta", async () => {

    assert.deepEqual(
        await obtenerTareas(respuesta(datos)),
        datos
    );
});

// Prueba 5: Respuesta vacía.
test("Detecta una respuesta vacía", async () => {

    await assert.rejects(
        obtenerTareas(respuesta([])),
        /No se encontraron tareas/
    );
});

// Prueba 6: Estructura incorrecta.
test("Detecta una estructura incorrecta", async () => {

    await assert.rejects(
        obtenerTareas(respuesta({})),
        /estructura incorrecta/
    );

    await assert.rejects(
        obtenerTareas(respuesta([{ id: 1 }])),
        /datos incorrectos/
    );
});

// Prueba 7: Fallo de conexión.
test("Controla un fallo de conexión", async () => {

    const sinRed = async () => {
        throw new Error("Sin red");
    };

    await assert.rejects(
        obtenerTareas(sinRed),
        /No se pudo conectar/
    );
});

// Prueba 8: Error HTTP.
test("Controla un error HTTP", async () => {

    const errorHTTP = async () => ({
        ok: false,
        status: 404
    });

    await assert.rejects(
        obtenerTareas(errorHTTP),
        /Error HTTP: 404/
    );
});

// Prueba 9: JSON inválido.
test("Controla un JSON inválido", async () => {

    const errorJSON = async () => ({
        ok: true,
        json: async () => {
            throw new Error("JSON inválido");
        }
    });

    await assert.rejects(
        obtenerTareas(errorJSON),
        /JSON válido/
    );
});