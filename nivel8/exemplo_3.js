// Exemplo 3 - Pegar uma parte e mostrar (slice + join)
const produtos = [
    'Mouse', // 0
    'Teclado', // 1
    'Monitor', // 2
    'Headset', // 3
    'Webcam', // 4
];

// slice(2, 5) pega itens dos índices 2, 3 e 4 ("Monitor", "Headset", "Webcam")
const destaque = produtos.slice(2, 5);
console.log('Produtos em destaque:', destaque.join(', ')); // "Monitor, Headset, Webcam"
//fim