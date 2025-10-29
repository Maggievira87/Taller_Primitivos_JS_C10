const prompt = require("prompt-sync")();
let nacimiento = prompt("¿En qué año naciste? ");
let añoActual = new Date().getFullYear();
let edad = añoActual - nacimiento;
console.log("Tienes aproximadamente " + edad + " años.");