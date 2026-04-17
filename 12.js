const prompt = require("prompt-sync")()

const numeroLimite = parseInt(prompt('Escolha um numero limite'))


for( let contador = 0; contador <= numeroLimite; contador++){
   console.log(contador++)}