const prompt = require("prompt-sync")();
let num1 = prompt("Ingresa el primer número: ");
let num2 = prompt("Ingresa el segundo número: ");
num1 = Number(num1);
num2 = Number(num2);
let suma = num1 + num2;
console.log("La suma de los dos números es:", suma);