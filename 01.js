const prompt = require('prompt-sync')()

const nota1 = parseFloat(prompt("Qual sua primeira nota?"))
const nota2 = parseFloat(prompt("Qual sua segunda nota?"))

const media = (nota1 + nota2)/2

console.log(`sua média é ${media.toFixed(2)}`)


