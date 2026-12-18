/* -----------------------------------------------------------------------

Nombre: ANA PATRICIA MOYA RODRÍGUEZ
Fecha: 17/12/2026
Módulo: MF0951 - Integración de componentes software en páginas web
Unidad: UF1305 - Programación con lenguajes de guión en páginas web

----------------------------------------------------------------------- */

/* -------------------------- EJERCICIO ----------------------------------

Solicita al usuario diez números enteros. Al finalizar, indica cuántos son positivos,
cuántos son negativos y cuántos son iguales a cero. 
Calcula también la suma de todos los números introducidos.

Ejemplo de resultado:

===== RESULTADOS =====

Números positivos: 6
Números negativos: 3
Ceros: 1
Suma total: 28

--------------------------------------------------------------------------*/

let numerosenteros;
let contador = 10;
let sumatotal = 0;
let numerosnegativos = 0;
let numerospositivos = 0;
let numerocero = 0;

for (let i = 1; i <= 10; i++) {
    numerosenteros = Number(prompt("Introduce diez números enteros, positivos o negativos"));

    if (numerosenteros < 0) { 
        console.log("Esto es un número negativo");
        numerosnegativos++;
    } else if (numerosenteros > 0) {
        console.log("Esto es un número positivo");
        numerospositivos++;
    } else {
        numerocero++;
    }

    sumatotal += numerosenteros;

}

console.log(`
    ---------------------------------------------------------
    Números positivos introducidos: ${numerospositivos}
    Números negativos introducidos: ${numerosnegativos}
    Suma total: ${sumatotal}
    ---------------------------------------------------------
        `)

