"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = __importStar(require("readline"));
var soma_1 = __importDefault(require("./soma"));
var subtracao_1 = __importDefault(require("./subtracao"));
var multiplicacao_1 = __importDefault(require("./multiplicacao"));
var divisao_1 = __importDefault(require("./divisao"));
var potencia_1 = __importDefault(require("./potencia"));
var raiz_1 = __importDefault(require("./raiz"));
var bhaskara_1 = __importDefault(require("./bhaskara"));
function iniciar() {
    var leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    leitor.question("Digite sua opera\u00E7\u00E3o no formato:\n" +
        "numero1 numero2 Operacao\n" +
        "para Bhaskara: numero1 numero2 numero3 Baskhara\n\n", function (valor) {
        var instrucoes = valor.split(" ");
        console.log("Entrada recebida: ".concat(instrucoes, "\n"));
        var resultado = "";
        switch (instrucoes[instrucoes.length - 1].toLowerCase()) {
            case "soma":
                resultado = new soma_1.default().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                break;
            case "subtracao":
                resultado = new subtracao_1.default().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                break;
            case "multiplicacao":
                resultado = new multiplicacao_1.default().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                break;
            case "divizao":
                resultado = new divisao_1.default().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                break;
            case "potencia":
                resultado = new potencia_1.default().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                break;
            case "raiz":
                resultado = new raiz_1.default().calcula(Number(instrucoes[0]), Number(instrucoes[1]));
                break;
            case "baskhara":
                resultado = new bhaskara_1.default().calcula(Number(instrucoes[0]), Number(instrucoes[1]), Number(instrucoes[2]));
                break;
            default:
                resultado = "Operação inválida!";
        }
        console.log("Resultado: ".concat(resultado, "\n"));
        leitor.close();
    });
}
iniciar();
