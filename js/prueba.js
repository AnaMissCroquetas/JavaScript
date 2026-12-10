/* -----------------------------------------------------------------------

Nombre: ANA PATRICIA MOYA RODRÍGUEZ
Fecha: 10/12/2026
Módulo: MF0951 - Integración de componentes software en páginas web
Unidad: UF1305 - Programación con lenguajes de guión en páginas web

-----------------------------------------------------------------------

Analizamos un archivo:
Solicita el nombre de un archivo, incluida su extensión
Obtén por separado el nombre y la extensión
Utiliza lasIndexOf() para localizar el último punto, y
a que el nombre del archivo podría contener varios.

-------------------

Ejemplo de resultado:
Archivo: vacaciones.2026.jpg
Nombre: vacaciones.2026
Extensión: jpg
Es una imagen JPG: true
Es una imagen PNG: false
Es una imagen SVG: false
Es una imagen WEB: false

-------------------------------- */ 

console.log("=================================");

let nombrearchivo=prompt("Introduce el nombre del archivo más su extensión").trim().toLowerCase(); 

console.log("=======================================");

console.log("Nombre del archivo introducido: " + nombrearchivo); 

let nombre=nombrearchivo.indexOf("."); 
let extension=nombrearchivo.lastIndexOf("."); 

console.log(extension); 

console.log("=======================================");

console.log("Nombre del archivo: " + nombrearchivo.slice(0,nombre));
console.log("Extensión del archivo: "  + nombrearchivo.slice(extension+1)); 

let correcto=nombrearchivo.slice(extension+1); 

console.log("=======================================");

console.log("Es un archivo en formato JPG: " + (correcto == "jpg"));
console.log("Es un archivo en formato PNG: " + (correcto == "png"));
console.log("Es un archivo en formato SVG: " + (correcto == "svg"));
console.log("Es un archivo en formato WEB: " + (correcto == "web")); 

console.log("=======================================");




