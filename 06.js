const prompt = require('prompt-sync')()

const nota = parseFloat(prompt("qual a sua nota?"))
const frequencia = parseFloat(prompt("qual a sua frequencia?"))

if (nota >= 7 && frequencia >= 75){
    console.log(`você foi aprovado`)
} else {
    console.log(`você foi reprovado`)
}
