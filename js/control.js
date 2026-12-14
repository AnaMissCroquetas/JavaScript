/* let continuar=confirm("¿Deseas continuar?");
console.log("Has elegido: " + continuar);
if (continuar) {
    alert("Has decidido continuar");
}
console.log("Fin del programa"); */

/* let edad=Number(prompt ("Introduce tu edad"));
if (edad >=18) {
alert("Eres mayor de edad");
}
if (edad <18) {
alert("Eres menor de edad, no puedes pasar"); 
}
console.log("Fin del programa"); */

/* console.log=("=================================");

let altura=Number(prompt ("Introduce tu altura"));
if (altura <=1.40) {
alert("No puedes acceder a la atracción");
}
if (altura >=1.40) {
alert("Puedes disfrutar de la atracción");
}

(altura >=1.40)? alert("Tienes la altura"): alert("No tienes la altura"); 

console.log("Bienvenidos al parque de atracciones, disfruta de tu estancia"); */

/* console.log("=================================");

let compra=Number(prompt ("Introduce el importe de tu compra"));
let descuento=0; 

if (compra >=100) {
alert("Puedes disfrutar de un descuento del 10%");
descuento=(compra*0.1).toFixed(2); 
}

let preciofinal=(compra-descuento); 
console.log(`
    Importe original:${compra+"€"}
    Descuento aplicado:${descuento+"€"}
    Precio final:${preciofinal+"€"}
    `);

    console.log("================================="); */

/* console.log("=================================");

let numero=Number(prompt ("Introduce un número entero: "));

if (numero % 2 === 0) {
console.log("Es par");
}
if (numero % 2 !== 0) {
console.log("Es impar");
}

console.log(`
    Número introducido:${numero}
    `); */


/* let aleatorio = Math.floor(Math.random() * 5) + 1;

     console.log(`
        El número aleatorio generado es: ${aleatorio}
        `); 

    let adivina=Number(prompt ("Intenta adivinar el número, di uno del 1 al 5"));

    if (aleatorio == adivina) {

        alert("Enhorabuena, has acertado el número"); 
    } */

/* let contraseña1=prompt("Introduce tu contraseña");
let contraseña2=prompt("Vuelve a introducir tu contraseña, por favor");

if (contraseña1 === contraseña2) {
alert("Las contraseñas coinciden, acceso concedido");
}

if (contraseña1 !== contraseña2) {
alert("Las contraseñas no coindicen, acceso restringido"); 
} */

/* let capacidad=prompt("¿Cuántas personas se encuentran en el interior del edificio?");
const AFORO=80; 

if (capacidad <AFORO) {
    alert("Hay plazas disponibles");
    let disponibles=AFORO-capacidad;

    console.log(`
        Hay disponibles tantas plazas: ${disponibles}
        `) 

    } else { 
    alert("AFORO COMPLETO");
}

let disponibles=AFORO-capacidad; 

console.log(`

Número de personas introducidas: ${capacidad}
Aforo máximo: ${AFORO}

`) */

/* let usuario=prompt("Introduce tu nombre de usuario");
let contraseña=prompt("Introduce tu contraseña");
const SECRETO="anapatri"; 

if (contraseña === SECRETO) {
alert("¡Bienvenida a tu cuenta!");
} else { alert("¡Te has equivocado, acceso denegado!");
}

console.log(`
Tu nombre de usuario: ${usuario}
Contraseña introducida: ${contraseña}
Contraseña correcta: ${SECRETO}
    `) */

/* let nombre=prompt("Introduce el nombre del jugador");
let jugador=Math.floor(Math.random()*6)+1;     
let ordenador=Math.floor(Math.random()*6)+1;

if (jugador > ordenador) {
alert("Has ganado, marica");
} else { alert ("Has perdido, maricón");
}
console.log(`

    La puntuación del jugador ha sido: ${jugador}
    La puntuación del ordenador ha sido: ${ordenador} 

    `) */

/* let numero=Number(prompt("Introduce un número"));

if (numero === 0 ) {
    alert("Tu numero es igual a cero");
} else if (numero >0) {
    alert("Tu numero es positivo");
} else {
    alert("Tu número es negativo"); 
}

console.log(`
    Numero introducido: ${numero}
    `)

let nombre=prompt("Introduce tu nombre: ");
let edad=Number(prompt("Introduce tu edad"));

if (edad <12) {
alert("Clasificación: infancia");
} else if (edad <=17) {
    alert("Clasificación: adolescencia");
} else {
alert("Persona mayor");
} */

let elige = prompt("Elige piedra, papel o tijera").trim().toLowerCase(); 
let aleatorio = Math.floor(Math.random() * 3) + 1;
let eleccionordenador;


if (aleatorio == 1) {
    eleccionordenador="piedra"; 
    alert("Piedra");
} else if (aleatorio == 2)
    eleccionordenador="papel"; {
    alert("Papel");
} else {
    eleccionordenador="tijera";
    alert("Tijera");
}

console.log(`
    Tu elección: ${ elige }
    Elección del ordenador: ${ aleatorio }
`)















