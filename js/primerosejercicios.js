/* let nombre=prompt("Introduce tu nombre");
let apellido=prompt("Introduce tu apellido");

console.log("Bienvenido " + nombre + " " + apellido); */

/* let nombre=prompt("Introduce tu nombre");
let apellido=prompt("Introduce tu apellido");
let edad=prompt("Introduce tu edad");
let ciudad=prompt("Introduce tu ciudad");
let prof=prompt("Introduce tu trabajo");

console.log("=======================================")
console.log("FICHA PERSONAL")
console.log("Nombre: " +nombre);
console.log("Apellidos: " +apellido);
console.log("Edad: " +edad);
console.log("Ciudad: " +ciudad);
console.log("Profesión: " +prof);
console.log("=======================================") */

/* let nombre=prompt("Introduce tu nombre");
let edad=Number(prompt("Introduce tu edad actual")); 

console.log("Bienvenido " + nombre);
console.log((edad + 1)+ " Ya mismo un año más vieja"); */

/* let uno=Number(prompt("Introduce un número"));
let dos=Number(prompt("Introduce otro"));

let suma=uno+dos;
let resta=uno-dos;
let multiplicacion=uno*dos;
let division=uno/dos; 

console.log("=======================================");

console.log("CALCULADORA");
console.log("Sumar: " + suma); 
console.log("Restar: " + resta);
console.log("Multiplicar: " + multiplicacion);
console.log("Dividir: " + division);

console.log("=======================================") 

let base=Number(prompt("Introduce las medidas de la base en centímetros"));
let altura=Number(prompt("Introduce las medidas de la altura en centímetros"));

let area=base*altura; 
let perimetro= 2 * (base + altura);

console.log("=======================================");

console.log("DATOS INTRODUCIDOS");

console.log("Base: " + base + "cm");
console.log("Altura: " + altura + "cm");

console.log("CÁLCULO DE RECTÁNGULO");

console.log("Área: " + area + "cm2"); 
console.log("Perimetro: " + perimetro + "cm");

console.log("=======================================")


/* let edad=prompt("Introduce tu edad");
let ciudad=prompt("Introduce tu ciudad");
let prof=prompt("Introduce tu trabajo"); */

/* let nombre=prompt("Introduce tu nombre");
let nota1=Number(prompt("Nota del Primer examen"));
let nota2=Number(prompt("Nota del Segundo examen"));
let nota3=Number(prompt("Nota del Tercer examen"));

let notamedia=(nota1+nota2+nota3)(/3);

console.log("=======================================");

console.log("NOMBRE DEL ALUMNO");
console.log(nombre);

console.log("NOTAS DEL ALUMNO");
console.log("Primera nota: " + nota1);
console.log("Segunda nota : " + nota2);
console.log("Tercera nota: " + nota3); 

console.log("NOTA MEDIA"); 

console.log(notamedia); 

console.log("=======================================") */ 

/* let producto=prompt("Introduce el tipo de producto");
let precio=Number(prompt("Introduce precio por unidad"));
let cantidad=Number(prompt ("Introduce cantidad"));

let importe=(precio * cantidad);

console.log("=======================================");

console.log("TICKET DE COMPRA");

console.log("=======================================");

console.log("Tipo de producto: " + producto);
console.log(precio + "€");
console.log("Unidades: " + cantidad);

console.log("Importe total: " + importe);

console.log("=======================================")

console.log("Gracias por tu compra"); 

console.log("=======================================") */

/* let tiempo=Number(prompt("Introduce una cantidad de horas"));

let cantidad=(tiempo * 60);
let cantidad2=(tiempo * 600);

console.log("=======================================");

console.log("Tiempo introducido en horas: " + tiempo);
console.log("Equivalencia en minutos: " +cantidad);
console.log("Equivalencia en segundos: " +cantidad2);

console.log("======================================="); */

/* let radio=Number(prompt("Introduce el radio en centímetros de un círculo"));

const NUMEROPI=(3.14);
let area=NUMEROPI * radio;
let perimetro=2 * NUMEROPI * radio;

console.log("=======================================");

console.log("Radio introducido: " + radio);
console.log("Área: " + area);
console.log("Perímetro: " + perimetro);

console.log("======================================="); */

/* let cantidad=Number(prompt("Introduce el número de caramelos disponibles"));
let personas=Number(prompt("Introduce cuántas personas hay"));

let restante=cantidad % personas;

console.log("=======================================");

console.log("Número de caramelos disponibles: " + cantidad);
console.log("Numero de personas para repartir: " + personas);
console.log("Caramelos sobrantes: " + restante);

console.log("======================================="); */

console.log("=======================================");

let caja=200;
console.log("Dinero en caja: " + caja);

console.log("=======================================");

let venta1=Number(prompt("Introduce el importe de la primera venta"));
console.log("Importe de la primera venta: " + venta1); 
console.log("Importe que queda en caja: " + (caja +=venta1));

console.log("=======================================");

let venta2=Number(prompt("Introduce el importe de la segunda venta"));
console.log("Importe de la segunda venta: " + venta2);
console.log("Importe que queda en caja: " + (caja +=venta2));

console.log("=======================================");

let venta3=Number(prompt("Introduce el importe de la tercera venta"));
console.log("Importe de la segunda venta: " + venta3);
console.log("Importe que queda en caja: " + (caja +=venta3));

console.log("=======================================");

let devolucion=Number(prompt("Introduce el importe de una devolución"));
console.log("Importe de la devolución: " + devolucion);
console.log("Importe que queda en caja: " + (caja -=devolucion)); 

console.log("=======================================");


























