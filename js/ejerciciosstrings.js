/* console.log("=======================================")

let frase=prompt("Introduce una frase");

console.log("=======================================")

console.log("Frase introducida: " + frase);
console.log("Número de caracteres: " + frase.length); 
console.log("Texto en mayúsculas: "  + frase.toUpperCase());
console.log("Texto en minúscula: "  + frase.toLowerCase());
console.log("Primer carácter: " + frase[0]); 
console.log("Último carácter: " + frase[frase.length -1]); */

/* console.log("======================================="); 

let nombre=prompt("Introduce tu nombre");
let apellidos=prompt("Introduce tus apellidos");
let ciudad=prompt("Introduce tu localidad");

console.log("=======================================");

console.log("Nombre introducido: " + nombre);
console.log("Apellidos introducido: " + apellidos);
console.log("Localidad introducida: " + ciudad);

console.log("=====FICHA PERSONAL====="); 

console.log("Nombre: " + nombre.trim().toUpperCase());
console.log("Apellidos: " + apellidos.trim().toUpperCase());
console.log("Localidad: " + ciudad.trim().toUpperCase()); */ 

/* console.log("======================================="); 

let nombre=prompt("¿Cómo te llamas?");
let primerapellido=prompt("¿Cuál es tu primer apellido?");
let segundoapellido=prompt("¿Y el segundo?");

console.log("======================================="); 

console.log("Nombre: " + nombre);
console.log("Primer apellido: " + primerapellido);
console.log("Segundo apellido: " + segundoapellido);

console.log("Iniciales: " + nombre.trim().charAt(0)+"." + primerapellido.trim().charAt(0)+ "." + segundoapellido.trim().charAt(0)); 

console.log("======================================="); */ 

/* console.log("=======================================");

let nombre=prompt("¿Cómo te llamas?");
let primerapellido=prompt("¿Cuál es tu primer apellido?");

console.log("=======================================");

console.log("Nombre del usuario: " + nombre);
console.log("Apellido del usuario: " + primerapellido);

console.log("Nombre del usuario: " + nombre.trim().slice(0,3) + primerapellido.trim().slice(0,3).toLowerCase());

console.log("======================================="); */ 

/* console.log("=======================================");

let frase=prompt("Introduce una frase");
let palabra=prompt("¿Qué palabra quieres buscar dentro de tu frase?");

console.log("=======================================");

console.log("Frase introducida: " + frase);
console.log("Palabra que busca: " + palabra);

console.log("Contiene la palabra: " + frase.trim().includes(palabra)); 
console.log("Primera palabra: " + frase.trim().indexOf(palabra));
console.log("Última palabra: " + frase.trim().lastIndexOf(palabra)); 

console.log("======================================="); */

/* console.log("=======================================");

let frase2=prompt("Dime una frase");
let palabra2=prompt("¿Qué palabra quieres buscar dentro de la frase?");
let fraseformateada=frase2.toLocaleLowerCase();
let palabraformateada=palabra2.toLocaleLowerCase();

console.log("=======================================");

console.log("Frase introducida: " + frase2);
console.log("Palabra buscada: " + palabra2); 

console.log("=======================================");

console.log("Contiene la palabra: " + frase2.trim().includes(palabra2)); 

let exito=frase2.toLocaleLowerCase().includes(palabra2.toLocaleLowerCase());

(exito)? console.log("La palabra SÍ aparece"): console.log("La palabra NO aparece"); 

console.log("Primera posición: " + frase2.trim().indexOf(palabra2)); 
console.log("Segunda posición: " + frase2.trim().lastIndexOf(palabra2));

console.log("=======================================");

let coincide=frase2.indexOf((palabra2));

(coincide==-1)? console.log("No hay coincidencias"): console.log("La primera coincidencia empieza en la posición " +coincide); 

let coincide2=frase2.lastIndexOf((palabra2));

(coincide==coincide2)? console.log("Sólo hay una palabra que coincide en la posición: " + coincide):
console.log("La última posición empieza en: " + coincide2); 

console.log("======================================="); */ 

/* console.log("=======================================");

let correoelectronico=prompt("Introduce tu correo electrónico").trim().toLowerCase(); 

console.log("Correo introducido: " + correoelectronico);

console.log("=======================================");

let usuario=correoelectronico.indexOf("@");
let dominio=correoelectronico.lastIndexOf(".");

let medio=correoelectronico.substring(usuario+1,dominio); 

console.log("Usuario: " + correoelectronico.slice(0,usuario));
console.log("Dominio: " + correoelectronico.slice(dominio));
console.log("Medio: " +medio); 

console.log("======================================="); */  

/* console.log("=======================================");

let frase=prompt("Introduce una frase");
let palabracambio=prompt("Introduce la palabra que quieres cambiar");
let palabracambio2=prompt("Introduce dónde la quieres cambiar");

console.log("=======================================");

console.log("Frase introducida: " + frase);
console.log("Palabra que quieres cambiar: " + palabracambio);
console.log("Palabra que quieres añadir: " + palabracambio2);

console.log("=======================================");

console.log(frase.replace(palabracambio, palabracambio2));

console.log("======================================="); */ 

console.log("=======================================");

let nombre=prompt("Introduce tu nombre").trim().toLowerCase(); 
let apellido1=prompt("Introduce tu primer apellido").trim().toLowerCase(); 
let apellido2=prompt("Introduce tu segundo apellido").trim().toLowerCase(); 

console.log("=======================================");

console.log("Nombre introducido: " + nombre);
console.log("Primer apellido: " + apellido1);
console.log("Segundo apellido: " + apellido2);

console.log(nombre.charAt(0).toUpperCase() + nombre.substring(1) + " "+ apellido1.charAt(0).toUpperCase() + apellido1.substring(1) + " " +
apellido2.charAt(0).toUpperCase() + apellido2.substring(1));  































