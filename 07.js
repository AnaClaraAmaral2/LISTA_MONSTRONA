const prompt = require('prompt-sync')()

const escolaridade = prompt("você é estudante?")
const idade = parseInt(prompt('quantos anos você tem?'))

if (escolaridade == "sim" || escolaridade ==  "Sim" || escolaridade == "SIM " || idade >= 60){
    console.log(`você recebeu o desconto do cinema`)
}else {
    console.log(`você não recebe desconto`)}