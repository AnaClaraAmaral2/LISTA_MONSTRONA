const prompt = require('prompt-sync')()

const salarioInicial = parseFloat(prompt("Qual seu salário"))
const salarioFinal = salarioInicial*1.15

console.log(`Seu salário com 15% de aumento é ${salarioFinal}.`)