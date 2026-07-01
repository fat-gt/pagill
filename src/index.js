/**
 * Punto de entrada principal del proyecto
 */

function saludo(nombre) {
  return `¡Hola, ${nombre}! Bienvenido a mi proyecto.`;
}

function sumar(a, b) {
  return a + b;
}

module.exports = { saludo, sumar };

if (require.main === module) {
  console.log(saludo("Mundo"));
  console.log(`2 + 3 = ${sumar(2, 3)}`);
}
