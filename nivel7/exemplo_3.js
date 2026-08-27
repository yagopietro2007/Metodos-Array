// Exemplo 3 - números (A famosa pegadinha!)
const numeros = [10, 2, 30, 5];

// Se usarmos apenas numeros.sort():
// O JS converte para texto e ordena como string ("10", "2", "30", "5"), dando: [10, 2, 30,5] ou [10, 20 ... ]!
// Para ordenar numeros corretamente em ordem crescente:
numeros.sort((a, b) => a -b);
console.log("Números ordenados corretamente:", numeros); // [2, 5, 10, 30]