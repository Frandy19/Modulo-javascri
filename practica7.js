// Práctica 7: Día de la Semana con Switch
// Explicación: Se utiliza la estructura para comparar el valor numérico exacto de una variable e imprimir el día correspondiente.

const diaNumero = 3; 

switch (diaNumero) {
    case 1: console.log("Lunes"); break;
    case 2: console.log("Martes"); break;
    case 3: console.log("Miércoles"); break;
    case 4: console.log("Jueves"); break;
    case 5: console.log("Viernes"); break;
    case 6: console.log("Sábado"); break;
    case 7: console.log("Domingo"); break;
    default: console.log("Número inválido. Debe ser del 1 al 7.");
}