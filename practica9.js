// Práctica 9: Números Pares
// Explicación: Se recorren los números del 1 al 100 con un ciclo. Se utiliza el operador módulo para verificar si el resto de dividir entre 2 es cero .

for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}