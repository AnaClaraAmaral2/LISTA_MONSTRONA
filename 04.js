const prompt = require('prompt-sync')()

 const numero = parseInt(prompt('qual o numero?'))

 if(numero % 2 == 0) {
    console.log(`esse numero é par`)
 } else{ 
    console.log(`esse numero é impar`)
 }