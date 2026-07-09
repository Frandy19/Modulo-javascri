// Práctica 6: Sistema de Calificaciones
// Explicación: A través de múltiples condicionales, se evalúa el rango en el que cae la nota numérica para asignar una letra.

const nota = 85;
let resultado = "";

if (nota >= 90 && nota <= 100) {
    resultado = "A";
} else if (nota >= 80 && nota <= 89) {
    resultado = "B";
} else if (nota >= 70 && nota <= 79) {
    resultado = "C";
} else if (nota >= 60 && nota <= 69) {
    resultado = "D";
} else {
    resultado = "F";
}

console.log("Nota: " + nota);
console.log("Resultado: " + resultado);