/* alert("Hola, bienvenido a mi sitio web!");

let eresJoshua = confirm("¿Eres Joshua?");
console.log(eresJoshua);

let nombre = prompt("Por favor, ingresa tu nombre:");
console.log(nombre);

let colorFavorito = prompt("¿Cuál es tu color favorito?");
console.log("El color favorito de " + nombre + " es " + colorFavorito + ".");

let nacionalidad = prompt("¿Cuál es tu nacionalidad?");
console.log(nombre + " es de nacionalidad " + nacionalidad + ".");

// 1. Primeros numeros del 1 al 10
// Primera forma 
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
// Segunda forma 
let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}
// Tercera forma
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach(num => console.log(num));


// 2. Suma de números de 1 a nº
let N = prompt("Ingresa un número N:");
let suma = 0;
for (let j = 1; j <= N; j++) {
    suma += j;
}
console.log("La suma de 1 a " + N + " es: " + suma);


// 3. Imprimir números pares en rango del usuarios
let inicio = prompt("Ingresa el número inicial:");
let final = prompt("Ingresa el número final:");
for (let k = inicio; k <= final; k++) {
    if (k % 2 === 0) {
        console.log(k);
    }
}


// 4. Triángulo de asteriscos
let filas = prompt("¿Cuántas filas para el triángulo?");
for (let l = 1; l <= filas; l++) {
    console.log("*".repeat(l));
}


// 5. Arbol de Navidad
let altura = prompt("¿Qué altura para el árbol?");
for (let m = 1; m <= altura; m++) {
    console.log(" ".repeat(altura - m) + "*".repeat(2 * m - 1));
}
console.log(" ".repeat(altura - 1) + "||");
 */


// 6. Números Primos
/* let inicio = prompt("Ingresa el número inicial:");
let final = prompt("Ingresa el número final:");

inicio = parseInt(inicio);
final = parseInt(final);

// comprobaciones de rango incio y final
if (inicio>0 && final>inicio){
    for (let posiblePrimo = inicio; posiblePrimo <= final; posiblePrimo++) {

        // Calculo de la divion
        let VecesDivisible = 0;
        for(let num = 1; num <= posiblePrimo; num++){
            if (posiblePrimo % num === 0){
                VecesDivisible++;
            }
        }
        if (VecesDivisible === 2){
            console.log(posiblePrimo);
        }
    }
} */

/* }

     function esPrimo(num) {
    if (num < 2) return false;
    let sqr = Math.sqrt(num);
    for (let i = 2; i <= sqr; i++) {
        if (num % i === 0) return false;
    }
    return true;
} 

console.log("Números primos en el rango [" + inicio + ", " + final + "]:");
for (let n = inicio; n <= final; n++) {
    if (esPrimo(n)) {
        console.log(n);
    }
} */

// 7. Número secreto
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intento = 0;
let adivinado = false;

while (!adivinado) {
    let numeroUsuario = prompt("Adivina el número secreto (entre 1 y 100):");
    numeroUsuario = parseInt(numeroUsuario);
    intento++;
    
    if (numeroUsuario === numeroSecreto) {
        console.log("¡Felicidades! ¡Has acertado en " + intento + " intentos!");
        adivinado = true;
    } else if (numeroUsuario < numeroSecreto) {
        console.log("El número es mayor. Intenta de nuevo.");
    } else {
        console.log("El número es menor. Intenta de nuevo.");
    }
}
// 8. Calculadora simple prueba de commit.