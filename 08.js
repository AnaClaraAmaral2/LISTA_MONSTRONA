const prompt = require('prompt-sync')()

const senha = parseInt(prompt('qual senha quer salvar?'))
const senhaEntrada = parseInt(prompt('Insira sua senha'))

if (senhaEntrada == senha){
    console.log('você entrou com sucesso')
} else { 
    console.log('senha incorreta')
}
 