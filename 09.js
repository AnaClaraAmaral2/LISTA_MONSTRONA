const prompt = require("prompt-sync")()

const tabuada = parseInt(prompt("Quer fazer qual tabuada?"))

for(let contador = 1; contador <= 10; contador++){
    console.log(`${tabuada} x ${contador} = ${contador * tabuada}`)
}

