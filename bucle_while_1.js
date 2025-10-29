const prompt = require("prompt-sync")();
let numero = prompt("Ingresa un número: ");
numero = Number(numero);
let contador = 1;
if (numero > 0) {
    while (contador <= numero) {
    console.log(contador);
    contador++; // Aumentar el contador
  }
} else {
  console.log("Escribe un número mayor que cero.");
}
