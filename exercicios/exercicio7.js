let idadesDosAmigos = [25, 28, 30, 27, 26];

// 1. Crie uma variável para guardar o total da soma
let somaDasIdades = 0;

// 2. Use um loop 'for' para percorrer cada item da array
for (let i = 0; i < idadesDosAmigos.length; i++) {
  // 3. Em cada repetição, adicione o valor atual da array à variável de soma
  somaDasIdades += idadesDosAmigos[i]; 
  // O código acima é o mesmo que: somaDasIdades = somaDasIdades + idadesDosAmigos[i];
}

// 4. Exiba o resultado final
console.log("A soma de todas as idades é: " + somaDasIdades); 
// Saída: A soma de todas as idades é: 136