//Mini desafio de fixação

/*
Array inicial:
const jogos = [
    "Minecraft",
    "FIFA",
    "GTA",
    "Valorant",
    "Fortnite"
];

Passos pedidos:
1. Verifique se "Minecraft" existe.
2. Descubra a posição de "Valorant".
3. Crie um novo array contendo apenas "GTA", "Valorant" e "Fortnite"
4. Organize esse novo array em ordem alfabética.
5. Transforme o resultado em texto usando " | ".

------------------------------------------------------------------------
------------------------------------------------------------------------
--


Resultado esperado final:
"Fortnite | GTA | Valorant"

*/

console.log(" ===9. Mini desafio de fixação === ");

const jogos = [
    "Minecraft", //0
    "FIFA",      //1
    "GTA",       //2
    "Valorant",  //3
    "Fortnite"   //4
];
//1. Verifique se "Minecraft" existe.
const temMinecraft = jogos.includes("Minecraft");
console.log("1. Tem Minecraft existe?", temMinecraft); 