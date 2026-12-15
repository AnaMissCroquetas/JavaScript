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



/* let elige = prompt("Elige piedra, papel o tijera").trim().toLowerCase();

if (elige === "piedra" || elige === "papel" || elige === "tijera") {
    let aleatorio = Math.floor(Math.random() * 3) + 1;
    let eleccionordenador;
    if (aleatorio == 1) {
        eleccionordenador = "piedra";
        alert("Piedra");
    } else if (aleatorio == 2) {
        eleccionordenador = "papel";
        alert("Papel");
    } else {
        eleccionordenador = "tijera";
    }

    console.log(`
    Tu elección: ${elige}
    Elección del ordenador: ${eleccionordenador}
`)

    if (elige == eleccionordenador) {
        console.log("Ha habido un empate")
    } else if
        ((elige == "piedra" && eleccionordenador == "tijera") ||
        (elige == "papel" && eleccionordenador == "piedra") ||
        (elige == "tijera" && eleccionordenador == "papel")) {
        console.log("Has ganado")
    }

    else {

        console.log("Has perdido");
    }
}

*/

/* let opcion = "casa";

switch (opcion) {

    case "piedra":
        console.log("Opción piedra");
        break;

    case "tijera":
        console.log("Opción tijera");
        break; 

    case "papel":
        console.log("Opción papel");
        break;
        default: console.log("Te has equivocado de palabra");
}

-- Esto se puede hacer tanto con strings como con números --

*/

/* let mes = Number(prompt("Introduce un mes del año en formato número: ")); 

switch (mes) {
    case 1:
        console.log("Invierno");
        break;

    case 2:
        console.log("Invierno");
        break;

    case 3:
        console.log("Primavera");
        break;

    case 4:
        console.log("Primavera");
        break;

    case 5:
        console.log("Primavera");
        break;

    case 6:
        console.log("Verano");
        break;

    case 7:
        console.log("Verano");
        break;

    case 8:
        console.log("Verano");
        break;

    case 9:
        console.log("Otoño");
        break;

    case 10:
        console.log("Otoño");
        break;

    case 11:
        console.log("Invierno");
        break;

    case 12:
        console.log("Invierno");
        break;
    
        default:("No has introducido un valor adecuado"); 

}

/* Otra opción es:

switch (mes) {
case 12:
    case 1:
        case 2:
            alert:("Es invierno"); 

            ...


}

Otra manera de indicar:

case 2:
    if(mes===12) {
    console.log ("Es diciembre");
} else if(mes===1){
 console.log("Es enero");
 } else {
console.log("Es febrero"); 
 }

*/

/* console.log(`
    Mes introducido: ${mes}
    `)

*/

/* console.log("=========================");



let codigo = Number(prompt(`

    Hoy tenemos:

    1. Hamburguesa (8.50 €)
    2. Pizza (10 €)
    3. Ensalada (6.50 €)
    4. Pasta (9 €)

    ¿Qué desea comer? Introduzca el código.

`))

let nombre;
let precio;
let exito;

switch (codigo) {
    case 1:
        nombre = "Hamburguesa";
        precio = 8.50;
        exito = true;
        console.log("Hamburguesa");
        alert("Has solicitado la hamburguesa");
        break;
    case 2:
        nombre = "Pizza";
        precio = 10;
        exito = true;
        console.log("Pizza");
        alert("Has solicitado la pizza");
        break;
    case 3:
        nombre = "Ensalada";
        precio = 6.50;
        exito = true;
        console.log("Ensalada");
        alert("Has solicitado la ensalada");
        break;
    case 4:
        nombre = "Pasta";
        precio = 9;
        exito = true;
        console.log("Pasta");
        alert("Has solicitado la pasta");
        break;
    default:
        exito = false;
        alert("No has introducido una opción válida");
}

if (exito) {

    let cantidad = Number(prompt("¿Cuántas unidades quieres?"));
    let bebida = confirm("¿Quieres bebida?");
    let preciototal;
    let preciobebida = 0;
    let preciomenu = precio * cantidad;

    if (bebida) {
        let preciobebida = cantidad * 2;
        preciototal = preciomenu += preciobebida;
    }


    alert(`
        
    ========== RESTAURANTE ===============

    Plato solicitado: ${nombre}
    Cantidad: ${cantidad}
    Precio por plato: ${precio}
    Subtotal: ${preciomenu}
    Bebida: ${preciobebida}

    Precio final: ${preciototal}

    ======================================
        
        `)

    console.log(`
    
    ========== RESTAURANTE ===============

 Plato solicitado: ${nombre}
    Cantidad: ${cantidad}
    Precio por plato: ${precio}
    Subtotal: ${preciomenu}
    Bebida: ${preciobebida}

    Precio final: ${preciototal}

    ======================================
    
    `)

}

console.log("========================="); */

/* let nombre = prompt("¿Cuál es tu nombre, aventurero?");
let personaje = prompt(`¿Qué personaje quieres ser?

    Guerrero
    Mago
    Arquero

`).trim();

let vidajugador = 0;
let fuerzajugador = 0;
let vidaenemigo = 100;
let fuerzaenemigo = Math.floor(Math.random() * (40 - 20 + 1) + 20);

switch (personaje.toLowerCase()) {
    case "guerrero":
        nombre = "guerrero";
        vidajugador = 100;
        fuerzajugador = 30;
        console.log("Has elegido guerrero y esta es su ficha: 100 vida inicial, 30 de fuerza de ataque");
        alert("Has escogido guerrero");
        break;
    case "mago":
        nombre = "mago";
        vidajugador = 80;
        fuerzajugador = 40;
        console.log("Has escogido mago y esta es su ficha: 80 de vida inicial, 40 de fuerza de ataque");
        alert("Has escogido mago");
        break;
    case "arquero":
        nombre = "arquero";
        vidajugador = 90;
        fuerzajugador = 35;
        console.log("Has escogido arquero y esta es su ficha: 90 de vida inicial, 35 de fuerza de ataque");
        alert("Has escogido arquero");
        break;
    default:
        alert("Has introducido un personaje incorrecto");
}

console.log("================================"); 

console.log ("Primera ronda");

vidaenemigo-fuerzajugador;
console.log("La vida del enemigo quedo en: " + vidaenemigo);

vidajugador-=fuerzaenemigo; 
console.log("La vida del jugador quedo en: " + vidajugador);

if (vidaenemigo==vidajugador) {
console.log("Ha habido un empate"); 
} else if (vidaenemigo<vidajugador) {
console.log("Ganó el enemigo"); 
} else {
console.log("¡HAS GANADO!");
}

console.log (`
    
    =============== ESTADÍSTICAS =======================

    JUGADOR: ${nombre}
    Vida: ${vidajugador}
    Fuerza: ${fuerzajugador}

    -----------------------------------------------------
    
    ENEMIGO: Un orco salvaje de la pradera
    Vida: ${vidaenemigo}
    Fuerza: ${fuerzaenemigo}
    `)

    */
