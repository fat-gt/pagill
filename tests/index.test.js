const { saludo, sumar } = require("../src/index");

function assert(condicion, mensaje) {
  if (!condicion) throw new Error(`FALLÓ: ${mensaje}`);
  console.log(`PASÓ: ${mensaje}`);
}

assert(saludo("Juan") === "¡Hola, Juan! Bienvenido a mi proyecto.", "saludo() retorna mensaje correcto");
assert(sumar(2, 3) === 5, "sumar(2, 3) retorna 5");
assert(sumar(0, 0) === 0, "sumar(0, 0) retorna 0");
assert(sumar(-1, 1) === 0, "sumar(-1, 1) retorna 0");

console.log("\nTodos los tests pasaron!");
