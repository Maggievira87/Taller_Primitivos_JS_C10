const prompt = require("prompt-sync")();
let contraseña = prompt("Ingresa la contraseña: ");
while (contraseña !== "1234") {
  console.log("Contraseña incorrecta, intenta de nuevo.");
  contraseña = prompt("Ingresa la contraseña: ");
}
console.log("¡Contraseña correcta!");