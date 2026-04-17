const prompt = require('prompt-sync')()

const ano = parseInt(prompt("Qual o seu ano de nascimento?"))


if (ano <= 2008){
    console.log(`você já atingiu a maior idade`)
} else {
    console.log(` você ainda é menor de idade`)
}