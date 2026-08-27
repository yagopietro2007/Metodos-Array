// Exemplo 4 - mostrando que NÃO altera o array original
const frutas = ["Maçã", "Banana", "Laranja", "Uva"];
const novasFrutas = frutas.slice(1, 3);

console.log("Array original (intacto):", frutas); // ["Maçã", "Banana", "Laranja", "Uva"]
console.log("Novo array fatiado:", novasFrutas);// ["Banana", "Laranja"]