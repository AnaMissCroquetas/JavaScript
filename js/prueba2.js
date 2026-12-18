/* -----------------------------------------------------------------------

Nombre: ANA PATRICIA MOYA RODRÍGUEZ
Fecha: 04/12/2026
Módulo: MF0951 - Integración de componentes software en páginas web
Unidad: UF1305 - Programación con lenguajes de guión en páginas web

----------------------------------------------------------------------- */ 

console.log("====== EJERCICIO 2 ======");

console.log("==== RESUMEN ====");

let usuario=prompt("Introduce tu nombre como participante: ").trim();
let lunes=Number(prompt("¿Cuántos pasos has hecho el lunes?"));
let martes=Number(prompt("¿Cuántos pasos has hecho el martes?"));
let miercoles=Number(prompt("¿Cuántos pasos has hecho el miércoles?"));
let jueves=Number(prompt("¿Cuántos pasos has hecho el jueves?"));
let viernes=Number(prompt("¿Cuántos pasos has hecho el viernes?"));
const PASOS=0.75; 

let totalpasos=(lunes + martes + miercoles + jueves + viernes);
let mediadia=(totalpasos /5);
let maximodia=(Math.max(lunes,martes,miercoles,jueves,viernes)); 
let minimodia=(Math.min(lunes,martes,miercoles,jueves,viernes)); 
let diferencia=(maximodia - minimodia); 
let distanciatotal=(Math.ceil(totalpasos * PASOS / 1000)); 

console.log("Nombre del participante: " + usuario); 
console.log("Pasos totales del lunes: " + lunes);
console.log("Pasos totales del martes: " + martes);
console.log("Pasos totales del miércoles: " + miercoles);
console.log("Pasos totales del jueves: " + jueves);
console.log("Pasos totales del viernes: " + viernes);

console.log("Pasos totales: " + totalpasos);
console.log("Media diaria: " + mediadia);
console.log("Máximo de pasos al día: " + maximodia);
console.log("Mínimo de pasos al día: " + minimodia);

console.log("Diferencia de pasos: " + diferencia);
console.log("Distancia total recorrida en kilómetros: " + distanciatotal); 

console.log("==== RESULTADO ====");

console.log(`
     ============== FICHA DE ACTIVIDAD FÍSICA ==================

        Usuario: ${usuario.toLocaleUpperCase()}
        Pasos del lunes recorridos: ${lunes}
        Pasos del martes recorridos: ${martes}
        Pasos del miércoles recorridos: ${miercoles}
        Pasos del jueves recorridos: ${jueves}
        Pasos del viernes recorridos: ${viernes}

        Total de pasos: ${totalpasos}
        Media diaria: ${mediadia}
        Máximo diario: ${maximodia}
        Mínimo diario: ${minimodia}
        Diferencia: ${diferencia}
        Distancia recorrida: ${distanciatotal} Km.  
        =======================================================
    `)
















   /*  console.log("=======================================");

    let usuario=prompt("Introduce tu nombre de usuario: ").trim();
    let titulo=prompt("Introduce el título del libro: ").trim();
    let autor=prompt("Introduce el nombre del autor o autora: ").trim();
    let paginas=Number(prompt("Número de páginas del libro: "));
    const SEMANA=7; 
    
    let aleatorio=Math.floor(Math.random()*10);
    let aleatorio2=Math.floor(Math.random()*10);
    let aleatorio3=Math.floor(Math.random()*10);

    console.log("=======================================");

    console.log("Nombre introducido: " + usuario);
    console.log("Libro: " + titulo);
    console.log("Autor: " + autor); 
    console.log("Número de páginas del libro: " + paginas); 

    console.log("=======================================");console.log("=======================================");

    console.log("Nombre introducido: " + usuario);
    console.log("Libro: " + titulo);
    console.log("Autor: " + autor); 
    console.log("Número de páginas del libro: " + paginas); 

    console.log("=======================================");
    
    console.log("Código de usuario: " + usuario.substring(0,3).toUpperCase() + "-" + titulo.substring(0,3).toUpperCase() + "-" + aleatorio + aleatorio2 + aleatorio3);
    
    let codigo=(usuario.substring(0,3).toUpperCase() + "-" + titulo.substring(0,3).toUpperCase() + "-" + aleatorio + aleatorio2 + aleatorio3); 
    let duracion=Math.ceil(paginas/SEMANA); 

    console.log(`
        
        ============== FICHA DE PRÉSTAMO ==================

        Usuario: ${usuario.toLocaleUpperCase()}
        Título del libro prestado: ${titulo}
        Autor del libro: ${autor}
        Número de páginas del libro: ${paginas}
        Código de préstammo: ${codigo}

        Duración: ${SEMANA}
        Páginas diarias: ${duracion}

        ============= VIVA LA CULTURA ========================= 

`) */ 
