import * as readline from "readline";
import Soma from "./soma";
import Subtracao from "./subtracao";
import Multiplicacao from "./multiplicacao";
import Divisao from "./divisao";
import Potencia from "./potencia";
import Raiz from "./raiz";
import Baskhara from "./bhaskara";

function iniciar() {
    const leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    leitor.question(
        `Digite sua operação no formato:\n` +
        `numero1 numero2 Operacao\n` +
        `para Bhaskara: numero1 numero2 numero3 Baskhara\n\n`,
        (valor) => {
            const instrucoes = valor.split(" ");
            console.log(`Entrada recebida: ${instrucoes}\n`)

            let resultado = "";

            switch (instrucoes[instrucoes.length - 1].toLowerCase()) {
                case "soma":
                    resultado = new Soma().calcula(Number(instrucoes[0]), Number(instrucoes[1]))
                    break;
                case "subtracao":
                    resultado = new Subtracao().calcula(Number(instrucoes[0]), Number(instrucoes[1]))
                    break;
                case "multiplicacao":
                    resultado = new Multiplicacao().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                    break;
                case "divizao":
                    resultado = new Divisao().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                    break;
                case "potencia":
                    resultado = new Potencia().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                    break;
                case "raiz":
                    resultado = new Raiz().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                    break;
                case "baskhara":
                    resultado = new Baskhara().calcula(
                        Number(instrucoes[0]),
                        Number(instrucoes[1]),
                        Number(instrucoes[2])
                    );
                    break;
                default:
                    resultado = "Operação inválida!";
            }

            console.log(`Resultado: ${resultado}\n`);
            leitor.close();
        }
    );
}

iniciar();
