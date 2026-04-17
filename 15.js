const prompt = require('prompt-sync')()



const notas = parseInt(prompt('quantas notas quer inserir?'))
let valorNotas = 0

for (let contador = 1; contador <= notas; contador++){
    valorNotas += parseFloat(prompt('adicione sua nota'))
}

console.log(`sua média é ${(valorNotas/notas).toFixed(2)}`)