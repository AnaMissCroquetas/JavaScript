/*console.log(Math.PI);
console.log(Math.sqrt(25)); */ 

/* Elevar potencia    console.log(Math.pow(2,3)); */


/* Calcula la raíz cuadrada de un número    console.log(Math.sqrt(25)); */


/* Devuelve el número mayor de una lista    console.log(Math.max(10,34,32,23); */


/* Devuelve el número menor de una lista    console.log(Math.min(10,34,32,23); */


/* Redondea el número entero más próximo    console.log(Math.round(4,2); */


/* Redondea el número entero más bajo    console.log(Math.floor(4,2); */


/* Elimina la parte decimal    console.log(Math.trunc(4,2); */


/* Génera un número pseudoaleatorio comprendido entre 0 y 1 (incluye el cero pero nunca alcanza el uno)
console.log(Math.random());


/* let numero=Math.floor(Math.random() * 10);
console.log(numero); */

/* Como si fuera un dado: para generar un número entero comprendido entre 1 y 6, podemos utilizar la siguiente expresión:
let dado=Math.floor(Math.random() * 6) + 1;
console.log(dado); */

/* Para generar un número entero aleatorio entre un mínimo y un máximo, incluyendo ambos valores, utilizaremos
la siguiente fórmula:

Math.floor(Math.random() * (maximo - minimo + 1)) + minimo; */ 

/* let minimo=20;
let maximo=50;

let numero=Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
console.log(numero);

/* Representar números con un tope máximo de decimales    console.log(numero.toFixed(0)); */

/* let numero=34.39334;
console.log(numero.toFixed(3)); */

/* let decimal=Number(prompt("Introduce un número decimal, pero con un punto, no con coma"));

console.log("=======================================");

console.log("Número original: " + decimal);

console.log("Math.round(): "+ Math.round(decimal)); 
console.log("Math.floor(): "+ Math.floor(decimal));

console.log("Math.ceil(): " + Math.ceil(decimal));
console.log("Math.trunc(): " + Math.trunc(decimal));

console.log("======================================="); */ 


/* Redondea el número entero más bajo    console.log(Math.floor(4,2); */

/* let decimal=Number(prompt("Introduce un número decimal, pero con un punto, no con coma"));

console.log("=======================================");

console.log("Número decimal indicado: " + decimal); 
console.log("Número al cuadrado: " +Math.pow(decimal,2));
console.log("Número al cubo: " +Math.pow(decimal,3));
console.log("Raíz cuadrada: " +Math.sqrt(decimal).toFixed(2));
console.log("Raíz cúbica: " +Math.cbrt(decimal).toFixed(2)); 

console.log("======================================="); */ 

/* let nombre=prompt("Introduce el nombre del estudiante");

let nota1=Number(prompt("Introduce la primera nota"));
let nota2=Number(prompt("Introduce la segunda nota"));
let nota3=Number(prompt("Introduce la tercera nota"));
let nota4=Number(prompt("Introduce la cuarta nota"));

console.log("=======================================");

console.log("Nombre del estudiante: " + nombre);

console.log("=======================================");

console.log("Primera nota: " + nota1);
console.log("Segunda nota: " + nota2);
console.log("Tercera nota: " + nota3);
console.log("Cuarta nota: " + nota4);

console.log("=======================================");

let max=Math.max(nota1,nota2,nota3,nota4);
let min=Math.min(nota1,nota2,nota3,nota4);

console.log("=======================================");

console.log("Nota máxima: " +max);
console.log("Nota mínima: " +min);
console.log("Diferencia: " +(max-min)); 
console.log("Media: " +(nota1+nota2+nota3+nota4)/4);

console.log("======================================="); */



// console.log("Diferencia: " +(Math.max(nota1,nota2,nota3,nota4) - Math.min(nota1,nota2,nota3,nota4))); 


/* let temperatura1=Number(prompt("Introduce la temperatura de la ciudad de Córdoba"));
let temperatura2=Number(prompt("Introduce la temperatura de la ciudad de Granada"));

console.log("=======================================");

console.log("Temperatura de Córdoba: " + temperatura1);
console.log("Temperatura de Granada " + temperatura2);
console.log("Diferencia de grados: " +Math.abs(temperatura1-temperatura2));

/* let diferencia=temperatura1-temperatura2; 
console.log("Diferencia: " +Math.abs(diferencia)); */

/* console.log("=======================================")

let numero1=Math.floor(Math.random()*6)+1;
let numero2=Math.floor(Math.random()*6)+1;
let numero3=Math.floor(Math.random()*6)+1;

console.log("Primer dado: " +numero1);
console.log("Segundo dado: " +numero2);
console.log("Tercer dado: " +numero3);

console.log("Puntuación total: " +(numero1+numero2+numero3));
console.log("Valor máximo: " + Math.max(numero1,numero2,numero3));
console.log("Valor mínimo: " + Math.min(numero1,numero2,numero3));

console.log("=======================================")*/ 

/* console.log("=======================================")

let entero1=Number(prompt("Introduce un número entero, que sea máximo"));
let entero2=Number(prompt("Introduce un número entero, que sea mínimo"))

console.log("Número máximo: " + entero1);
console.log("Número mínimo: " + entero2); 

let entero3=Math.floor(Math.random() * (entero1  - entero2 + 1)) + entero2; 

console.log("Tercer número comprendido entre máximo y mínimo: " + entero3); 

console.log("=======================================") */

/* console.log("=======================================")

let numerototal=Number(prompt("Introduce el número de personas que asistirán a la excursión"));

console.log("Número de personas que asistirán a la excursión: " + numerototal);
console.log("Número de plazas por cada autobús: " + "50 plazas");

let autobusesnecesarios=Math.ceil(numerototal / 50);
let plazasdisponibles=(autobusesnecesarios * 50);
let plazaslibres=(plazasdisponibles - numerototal); 

console.log("Autobuses necesarios: " + autobusesnecesarios);
console.log("Plazas disponibles en autobús: " + plazaslibres);
console.log("Plazas libres: " + plazasdisponibles);

console.log("=======================================")*/  

/* console.log("=======================================")

let segundosnonegativos=Number(prompt("Introduce una cantidad de segundos enteros no negativos"));

console.log("Segundos introducidos: " + segundosnonegativos);

let horas=Math.floor(segundosnonegativos / 3600);
let minutos=Math.floor(segundosnonegativos / 60);
let minutosrestantes=minutos%60; 
let segundos=(segundosnonegativos);
let segundosrestantes=segundos%60; 

/*
let segundosrestastes=segundos%60; 
let minutosrestastes=minutos%60; 

*/
/* 
console.log("Horas: " + horas);
console.log("Minutos: " + minutos);
console.log("Minutos restantes:" + minutosrestantes);
console.log("Segundos: " + segundosnonegativos);
console.log("Segundos restantes: " + segundosrestantes);

console.log("=======================================") */


































/* console.log("Nota máxima: " +max);
console.log("Nota mínima: " +min);
console.log("Diferencia: " +(max-min)); 
console.log("Media: " +(nota1+nota2+nota3+nota4)/4);

console.log("======================================="); */ 
































