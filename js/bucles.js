/* let numero = 1;

while (numero <= 5) {
    console.log(numero);
    numero++;
}

let contador = 1;

while (contador <=5) {
console.log(`Repetición número ${contador}`);
contador++;
}

let nota=Number(prompt("Introduce una nota entre 0 y 10"));

while (isNaN(nota) || nota < 0 || nota > 10) {
alert("La nota introducida no es válida");

nota = Number(prompt("Introduce nuevamente la nota"));
}

alert(`La nota introducida es ${nota} `); */

/* let numeroentero=Number(prompt("Introduce un número entero positivo:" ));

while(numeroentero >=0) {
console.log(numeroentero);
numeroentero--;
}
console.log("¡Despegue!"); */

/* let numerospares=Number(prompt("Introduce un número par comprendido entre 1 y 50"));

while (numerospares <=50) {
    console.log(numerospares);
    numerospares +=2; 
}

console.log("¡Hasta aquí el final!"); */

/* let numerotabla=Number(prompt("Introduce un número y te mostraré la tabla de multiplicar"));
let contador = 0; 

while (contador <=10) {
console.log(`${numerotabla} x ${contador} = ${numerotabla * contador}`); 
contador++; 
}

console.log("Hasta aquí el final de la tabla"); */

/* let numeroentero=Number(prompt("Introduce un número entero positivo: "));
let contador = 1; 
let suma = 0;  

while (contador <=numeroentero) {
console.log(`Vuelta: ${contador}
    La suma total ahora mismo vale ${suma}`); 
    suma+=contador;
suma += contador; 

contador++; 

}

console.log(`
    Numero introducido: ${numeroentero}
    Suma total: ${suma}
    `)

    */

/* let edad;

do {
    edad = Number(prompt("Introduce una edad entre 1 y 120"));

    if (isNaN(edad) || edad < 1 || edad > 120) {
        alert("La edad introducida no es válida");
    }

} while (isNaN(edad) || edad < 1 || edad > 120);
alert(`Tu edad es ${edad}`); */


/* let nombre;
let precio;
let contador=0;
let acumulador=0; 
let añadir; 

do {
    
nombre = prompt("Introduce el nombre del producto");
precio = Number(prompt("Introduce el precio del producto"));
contador++; 
acumulador=acumulador+precio; 

continuar=confirm("¿Desea introducir más productos?");

document.getElementById("compra").innerHTML+=`<p>${nombre}: ${precio.toFixed(2)}</p>`

/* if (continuar) {
alert("Has decidido continuar");
} else {
    alert("Has cancelado la operación"); 

 
} while (continuar);

document.getElementById("compra").innerHTML+=`<p>=====================================</p>
<p> Total de productos: ${contador}</p>
<p> Total precio: ${acumulador}</p>`


/* alert(`Productos adquiridos: ${contador}
    Importe total: ${acumulador} + € `); 

console.log(`
    
    =============== IMPORTE DE LA COMPRA ======================

    Productos adquiridos: ${contador}
    Importe total: ${acumulador}
    
    `)


    */

/* let numerosecreto=Math.floor(Math.random() * 20) +1; 
let adivina; 
let contador=5;
alert(numerosecreto);  
let continuar; 

do {

    adivina=Number(prompt("Adivina el número secreto, tienes cinco intentos"));
    if (adivina!==null) {
    contador--;
    console.log(`
-------------------------------------------    
    Número secreto: ${numerosecreto}
    Número introducido: ${adivina}
-------------------------------------------
    `)
    
    if (numerosecreto<adivina) {
alert (`El número secreto es mayor que el introducido, te quedan ${contador} intentos`); 
      } else if (numerosecreto>adivina) {
      alert (`El número secreto es menor, te quedan ${contador} intentos`);
    } else {
      alert("¡Has acertado!")}
    }

} while (contador>0 && numerosecreto!==adivina); */


/* let usuario = prompt("Introduzca su nombre de usuario");
alert(`Bienvenido, dispones de 500 € de saldo`);

let saldoinicial = 500;
let opciones;
let ingreso=0; 
let retirado=0; 
let cantidad;
let totalingreso=0; 
let totalretirado=0; 

do {

    opciones = Number(prompt(`

==== Bienvenido a ROBABANK ====

    1. Consultar saldo
    2. Ingresar dinero
    3. Retirar dinero
    0. Salir

    Introduzca el código de la operación deseada. 

`))

    switch (opciones) {
        case 1:
            alert("Has seleccionado Consultar saldo. Su saldo inicial es: " + saldoinicial);
            break;

        case 2:
            alert("Has seleccionado Ingresar dinero");
            cantidad = Number(prompt("¿Cuándo dinero quieres ingresar?"));
            if (cantidad > 0) {
                saldoinicial += cantidad;
                ingreso++;
                totalingreso +=cantidad;
                alert(`Actualmente, tienes: ` + saldoinicial + `€`);
            } else {
                alert("Has ingresado una cantidad no válida");
            }
            break;

        case 3:
            alert("Has seleccionado retirar dinero");
            cantidad = Number(prompt("¿Cuánto dinero quieres retirar?"));
            if (cantidad > 0 && saldoinicial > cantidad) {
                saldoinicial -= cantidad;
                retirado++;
                totalretirado+=cantidad;  
                alert(`Actualmente, tienes: ` + saldoinicial + `€`);
            } else {
                alert("No tienes dinero suficiente para hacer la operación");
            }
            break;

        case 0:
            alert("¡Hasta pronto!");
            break;
        default:
            alert("Opción incorrecta, reinice el programa");
    } 

} while (opciones !== 0);

console.log(`
    
==== RESUMEN DE OPERACIONES ====

Saldo inicial = ${saldoinicial}

Número de ingresos = ${ingreso}

Total ingresado = ${totalingreso}

Número de retiradas = ${retirado}

Total retirado: ${totalretirado}

Saldo final: ${saldoinicial}

`) */

/* for (let i=1; i <=5; i++) {
    console.log(i); 
}

*/

/* let palabra="JavaScript";

for (let i=0; i <palabra.length; i++) {
console.log(`Posicion ${i}: ${palabra.charAt(i)}`)
}

*/

/* for (let i=3; i<=100; i+=3) {
console.log(i); 
} */

/* let numeroentero=Number(prompt("Introduce un número entero positivo"));

for (let i=1; i<=numeroentero; i*=2) {
console.log(i);
console.log("Números al cuadrado: " + i); 
} 
for (let j=1; j<=numeroentero; j*=3) {
    console.log(j); 
    console.log("Números al cubo: " + j); 
}

console.log("==================================="); 
console.log("Numero introducido: " + numeroentero); */

/* let numeroentero=Number(prompt("Introduce un número entero positivo")); 

/* for (let i = 1; i <= numeroentero; i++) {
    console.log("Número: " + i + " | Cuadrado: " + i**2 + " | Cubo: " + i**3);
}

*/

/* let numeroentero2=parseInt(prompt("Introduce un número entero comprendido entre 0 y 10"));
let acumulador=1; 

for (let i=1; i <=numeroentero2; i++) {
acumulador*=i;
console.log("Número introducido: " + numeroentero2 * acumulador); 
alert(`El factorial de ${numeroentero2} = ${acumulador}`); 
}

console.log("====================================");
console.log("Numero introducido: " + numeroentero2); */


let numeroentero2 = parseInt(prompt("Introduce un número entero comprendido entre 0 y 10"));
let factorial = 1;

if (numero == 0) {
    console.log(`${numeroentero2}!=1`);
} 

if (numeroentero2 >= 0 && numeroentero2 < 11) {

for (let i = 1; i <= numeroentero2; i++) {
    factorial *= i;
    console.log(`El factorial de ${numeroentero2} = ${factorial}`);
    alert(`El factorial de ${numeroentero2} = ${factorial}`);
} 
} else {
    console.log("No has introducido un número correcto");
}

/* console.log("====================================");
console.log("Numero introducido: " + numeroentero2); */


