/* function saludar(nombre) {
    console.log("Hola " + nombre + "" + " bienvenido al curso de JavaScript"); 
}

let minombre=prompt("¿Cuál es tu nombre?"); 

saludar(minombre);

saludar("Carlos");

let segundonombre=prompt("¿Cuál es tu segundo nombre?");

saludar(segundonombre); */

/* function cabecera() {
console.log("=====================================");
}

cabecera(); 
cabecera();
cabecera();

function cabecera2(estado) {
console.log(`===== ${estado} =====
    =============================`);
}

cabecera2("PIE");
cabecera2("TORTURA");
cabecera2("HAMBRE"); */

/* function lanzardado() {
console.log(Math.floor(Math.random()*6)+1); 
}

for (let i=1 ; i<=5 ; i++) {
lanzardado(); 
}   */


let numero1;
let numero2; 

switch (opcion) {

    case 1:
        let numero1=number(prompt("Dime el primer número")); 
        let numero2=number(prompt("Dime el segundo número")); 
        sumar(numero1+numero2);
        break;
    case 2:
        restar();
        break;
    case 3:
        multiplicar();
        break;
    case 4:
        dividir();
        break;
} 

        function sumar(a, b) {
            alert(`La suma de los números es: ${a + b}`);
        }

        function restar(a, b) {
            alert(`La resta de los números es: ${a - b}`);
        }

        function multiplicar(a, b) {
            alert(`La multiplicación de los números es: ${a * b}`);
        }

        function dividir(a, b) {
            if (b == 0) {
                alert(`No se puede dividir entre cero`);
            } else {
                alert(`La división de los números es: ${a / b}`);
            }
        }

