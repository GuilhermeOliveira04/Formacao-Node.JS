import { addi as add, sub, mul, div } from './calculadora.js';
import * as calc from './calculadora.js';



console.log(`o resultado da expressão ((5 + 3) * 2) / 4 é: ${div(mul(add(5, 3), 2), 4)}`)
console.log(`o resto da divisão de 10 por 3 é: ${calc.default(10, 3)}`)

calc.addi(10, 5);
calc.sub(10, 5);
calc.mul(10, 5);
calc.div(10, 5);
calc.default(10, 5);