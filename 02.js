const prompt = require('prompt-sync')()

const idade = parseFloat(prompt("Quantos anos você tem?"))
const ano = 365
const dias = idade*ano

console.log (`você tem aproximadamente ${ dias} dias de vida`)