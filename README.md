* TaskFlow S2 - Consumo y manipulación de datos

** Descripción

TaskFlow S2 es una aplicación web que permite consultar tareas desde una API externa. La información obtenida se muestra en una tabla y se puede filtrar según el estado de las tareas.
El proyecto aplica los conocimientos estudiados sobre programación funcional, manipulación del DOM, asincronía y consumo de APIs.

** Tecnologías utilizadas

HTML5
CSS3
JavaScript ES6+
Fetch API
Visual Studio Code
Git y GitHub

** API utilizada

JSONPlaceholder:
https://jsonplaceholder.typicode.com/users/1/todos
Esta API permite obtener información de prueba mediante peticiones HTTP.

** Instrucciones de ejecución

Descargar el repositorio.
Abrir la carpeta del proyecto en Visual Studio Code.
Ejecutar el archivo index.html mediante Live Server.
Presionar el botón Cargar tareas.
Utilizar el filtro para consultar las tareas según su estado.
Se requiere conexión a Internet para consumir la API.

** Estructura del proyecto

index.html: estructura de la aplicación.
assets/css/style.css: diseño y estilos.
src/api.js: consumo de la API y validación de respuestas.
src/utils.js: transformación, filtrado y resumen de los datos.
src/ui.js: actualización de los elementos del DOM.
src/main.js: integración de las funciones y eventos.

** Flujo de datos

La aplicación utiliza fetch y async/await para solicitar información a la API. Los datos recibidos se transforman mediante map, se filtran con filter y se calculan los contadores utilizando reduce.
Posteriormente, la información se muestra en la interfaz mediante la creación y modificación de elementos del DOM.
También se utiliza try/catch para controlar errores y mostrar mensajes al usuario cuando ocurre algún problema.

** Material de referencia

Material de estudio de los módulos 2 y 3 de JavaScript Avanzado y Frameworks Frontend, Universidad Fidélitas.
Creación de componentes en JavaScript, Autor Pablo E. Fernández Casado, Editorial: Ra-Ma Editorial
JavaScript: Guía completa, Autor Alessandra Salvaggio, Gualtiero Testa, Editorial: Marcombo.
Documentación de JSONPlaceholder:
https://jsonplaceholder.typicode.com/guide/

** Autor
Marco Calderon Fonseca

* Informe técnico de optimización, pruebas y refactorización

**Mejoras de la aplicación
Para esta segunda actividad se utiliza TaskFlow S2 como aplicación base.

**Las mejoras propuestas son:
Mejorar la accesibilidad de la tabla y la navegación por teclado.
Separar la validación de los datos del consumo de la API.
Evitar el cálculo innecesario de los contadores al filtrar las tareas.
Incorporar pruebas automatizadas para comprobar el funcionamiento de las funciones.

**Comparación de versiones en Main: https://github.com/marcocalderon87/S2_ConsumoAPIsJS_Marco_Calderon
Versión original: s2-antes.
Rama de mejoras: mejoras-informe.
Enlace de comparación: https://github.com/marcocalderon87/S2_ConsumoAPIsJS_Marco_Calderon/tree/mejoras-informe

**Pruebas automatizadas
Se utiliza la herramienta node:test de Node.js para comprobar la transformación, el filtrado y el resumen de datos, así como el manejo de errores de la API.
Para ejecutar las pruebas, abrir la terminal en la carpeta principal del proyecto y utilizar el comando:
npm test

**Resultados obtenidos:
Total de pruebas: 9
Pruebas aprobadas: 9
Pruebas fallidas: 0
Las evidencias se encuentran en la carpeta evidencias/informe.

**Despliegue de la aplicación
Plataforma: Netlify.
Enlace público: https://splendorous-panda-1fbc18.netlify.app/

Verificación del funcionamiento:
Realicé las pruebas de la aplicación publicada en Netlify y comprobé que las tareas se cargan correctamente desde la API, los filtros funcionan según la opción seleccionada y los contadores muestran las cantidades correspondientes. También verifiqué el acceso desde una ventana de incógnito. Todo funcionó correctamente y según lo esperado, sin presentar errores.
