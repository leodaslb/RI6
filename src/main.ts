import * as readline from 'readline';
import Mensagens from './mensagens';
import Multiplicacao from './multiplicacao';
import Soma from './soma';
import Subtracao from './subtracao';
import Divisao from './divisao';
import Radiciacao from './radiciacao';
import Potenciacao from './potenciacao';
import Equacao from './equacao';


let mensagens = new Mensagens();

let iniciar = () => {
    const leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
leitor.question('Quais são seus numeros  e a operação desejada? \n', (valor) => {
    let instrucoes = valor.split(' ')
  if (instrucoes[0] === 'Equação') {
    const calculo = new Equacao();
    leitor.question('Digite o coeficiente a: ', (aStr) => {
      const a = Number(aStr);
      leitor.question('Digite o coeficiente b: ', (bStr) => {
        const b = Number(bStr);
        leitor.question('Digite o coeficiente c: ', (cStr) => {
          const c = Number(cStr);

          let resultado = calculo.calcular(a, b, c);
          console.log(resultado);

          leitor.close();
          mensagens.comoUsar();
          iniciar();
        });
      });
    });
    return;
  }

    let n1 = Number(instrucoes[0])
    let n2 = Number(instrucoes[1])
    let operacao = instrucoes[2]
    if(instrucoes.length == 1){
        operacao = instrucoes[0]
    }

    
    console.log('Estas foram suas instruções:', instrucoes, '\n')
    
    switch (operacao) {
      case 'Somar':
        let calculo = new Soma()
        console.log(`O resultado da operação é: ${calculo.calcular(n1, n2)}\n`)
        break;
      case 'Subtrair':
        calculo = new Subtracao()
        console.log(`O resultado da operação é: ${calculo.calcular(n1, n2)}\n`)
        break;
      case 'Multiplicar':
        calculo = new Multiplicacao()
        console.log(`O resultado da operação é: ${calculo.calcular(n1, n2)}\n`)
        break;
      case 'Dividir':
        calculo = new Divisao()
        console.log(`O resultado da operação é: ${calculo.calcular(n1, n2)}\n`)
        break;
      case 'Potenciação':
        calculo = new Potenciacao()
        console.log(`O resultado da operação é: ${calculo.calcular(n1, n2)}\n`)
        break;
      case 'Radiciação':
        calculo = new Radiciacao()
        console.log(`O resultado da operação é: ${calculo.calcular(n1, n2)}\n`)
        break;
     
      
      case 'Sair':
        console.log(`Até uma próxima, falou...`)
        break;
      default:
        console.log(`Operação não entendida :(`)
    }
    leitor.close()
    if (operacao != 'Sair') {
      mensagens.comoUsar()
      iniciar()
    }
  });
}
mensagens.boasVindas()
mensagens.listarOpcoes()
mensagens.comoUsar()
iniciar()

