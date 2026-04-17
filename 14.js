const prompt = require('prompt-sync')()

const numero = parseInt(prompt('escreva um numero'))

let resultado = 1

for(let contador = 1; contador <= numero; contador++){
  resultado = resultado * contador
}



console.log(`${resultado}`)
    
 


