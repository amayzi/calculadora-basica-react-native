import { Alert } from 'react-native';
export function funcaoSoma(number1, number2) {
    const sum = parseFloat(number1) + parseFloat(number2);
    if (isNaN(sum)) {
        alert('Por favor, insira números válidos.');
    } else {
        alert(`A Soma é: ${sum}`);
    }
}
export function funcaoSub(number1, number2) {
    const sub = parseFloat(number1) - parseFloat(number2);
    if (isNaN(sub)) {
        alert('Por favor, insira números válidos.');
    } else {
        alert(`A Subtração é: ${sub}`);
    }
}
export function funcaoMult(number1, number2) {
    const mult = parseFloat(number1) * parseFloat(number2);
    if (isNaN(mult)) {
        alert('Por favor, insira números válidos.');
    } else {
        alert(`A Multiplicação é: ${mult}`);
    }
}
export function funcaoDiv(number1, number2) {
    const div = parseFloat(number1) / parseFloat(number2);
    if (isNaN(div)) {
        alert('Por favor, insira números válidos.');
    } else {
        alert(`A Divisão é: ${div}`);
    }
}