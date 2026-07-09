// Práctica 12: Promedio y Estado
// Explicación: Se guardan las notas en un arreglo, se suman iterando sobre ellas y se dividen entre la cantidad total para sacar el promedio. Luego se evalúa si aprueba (>= 70) o reprueba.

const notasEstudiante = [80, 90, 75, 95, 85];
let suma = 0;

// Calcular la suma de las notas
for (let i = 0; i < notasEstudiante.length; i++) {
    suma += notasEstudiante[i];
}

// Calcular el promedio
const promedio = suma / notasEstudiante.length;

// Determinar el estado (asumiendo que se aprueba con 70 o más)
const estado = promedio >= 70 ? "APROBADO" : "REPROBADO";

console.log("Notas:");
for (let i = 0; i < notasEstudiante.length; i++) {
    console.log(notasEstudiante[i]);
}
console.log("Promedio:\n" + promedio);
console.log("Estado:\n" + estado);