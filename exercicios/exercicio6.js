// 1. Crie uma variável para o número da tabuada
let numero = 7; 

// 2. Use um loop 'for' para calcular e exibir a tabuada de 1 a 10
for (let i = 1; i <= 10; i++) {
  // A variável 'i' vai de 1 até 10, representando os multiplicadores
  
  // Calcule o resultado da multiplicação
  let resultado = numero * i; 

  // Exiba o resultado no console.
  // A gente usa template literals (com crases ``) para juntar texto e variáveis de forma fácil.
  console.log(`${numero} x ${i} = ${resultado}`);
}