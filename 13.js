const prompt = require('prompt-sync')()

let nota = parseFloat(prompt('qual sua nota?'))


while (nota < 0 || nota > 10){
    nota = parseFloat(prompt('qual sua nota?'))

}