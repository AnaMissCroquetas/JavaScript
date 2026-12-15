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

let numeroentero=Number(prompt("Introduce un número entero positivo: "));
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


















