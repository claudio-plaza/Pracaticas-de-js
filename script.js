//clase 1   

/*const edad = 33;
let nombre = `claudio plaza`;

console.log(`buen dia, mi nombre es ${nombre} y tengo ${edad} años`);


let suma = 10 + 5;

console.log(`la suma de 10 + 5 es ${suma}`);

if (edad >= 18) {
    console.log('eres mayor de edad');
}else {
    console.log('eres menor de edad');
}*/

// clase 2

//ej 1
const nombre = "claudio plaza";
console.log(`buen dia, mi nombre es ${nombre}`);
// ej 2
let number9 = 9;
let number2 = 2;
let suma = number9 + number2;
console.log("sumar 9 + 2 es =  " + suma);

// ej 3
let resultado1 = 10 > 5 && 5 < 2;
console.log('¿10 > 5 y 5 < 2?', resultado1); // false

let resultado2 = 10 > 5 || 5 < 2;
console.log('¿10 > 5 o 5 < 2?', resultado2); // true


// ej 4
let edad = 33;
edad = 30;
const edad2 = 33;
edad2 = 33;

console.log("edad inicial = " + edad);

//ej 5

let explico = "este texto que defini anteriormenrte es una variable";
console.log(` escribiendo con comillas escribo la variable "explico" el resultado es =${explico}`);

//ej 6

let pago = true;
let deuda = false;
console.log("para ingresar al gim debe pagar. si "+ pago + " puede ingresar, si " + deuda + " no puede ingresar");

// ej 7 

let curso = true;
console.log(typeof curso); // Imprime 'boolean'

let number = 42;
console.log(typeof number); // Imprime 'number'


document.getElementById ('demo').innerHTML = 
"este valor es " + typeof + "<br><br>" + 
"si sumo dos nombres da como jhon + clark" + typeof + "<br><br>"
""







let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let firstOperand = null;
let shouldResetDisplay = false;

function appendNumber(number) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }
    display.value += number;
}

function appendOperator(op) {
    if (display.value === '') return;
    if (firstOperand === null) {
        firstOperand = parseFloat(display.value);
    } else {
        firstOperand = operate(operator, firstOperand, parseFloat(display.value));
        display.value = firstOperand;
    }
    operator = op;
    shouldResetDisplay = true;
}

function appendDot() {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }
    if (!display.value.includes('.')) {
        display.value += '.';
    }
}

function clearDisplay() {
    display.value = '';
    currentInput = '';
    operator = '';
    firstOperand = null;
    shouldResetDisplay = false;
}

function calculate() {
    if (operator === '' || shouldResetDisplay) return;
    let secondOperand = parseFloat(display.value);
    let result = operate(operator, firstOperand, secondOperand);
    display.value = result;
    firstOperand = null;
    operator = '';
    shouldResetDisplay = true;
}

function operate(op, a, b) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b !== 0 ? a / b : 'Error';
        default: return b;
    }
}

// Ejemplo de uso de typeof
let edadUsuario = 25;
console.log(typeof edadUsuario); // Imprime 'number'

let nombreUsuario = "Claudio";
console.log(typeof nombreUsuario); // Imprime 'string'

let esEstudianteUsuario = true;
console.log(typeof esEstudianteUsuario); // Imprime 'boolean'


