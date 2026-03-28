const prompt = require('prompt-sync')();
//Aqui solicitamos los números al usuario
let numero1 = parseFloat(prompt("Ingresa el primer número"));
let numero2 = parseFloat(prompt("Ingresa el segundo número"));
let numero3 = parseFloat(prompt("Ingresa el tercer número"));

if (isNaN(numero1) || isNaN(numero2) || isNaN(numero3)) {
    console.log(`Debes ingresar un valor númerico`);
} else {
    if (numero1 === numero2 && numero2 === numero3) {
        console.log(`Los tres números son iguales ${numero1},${numero2},${numero3}`);

    } else {
        let numeros = [numero1, numero2, numero3];

        numeros.sort((a, b) => a - b);


        let numeroMenor = numeros[0];
        let numeroCentro = numeros[1];
        let numeroMayor = numeros[2];

        console.log(`El número menor es: ${numeroMenor}\nEl número del centro es: ${numeroCentro}\nEl número mayor es: ${numeroMayor}`);


        console.log("Números ordenados de mayor a menor: ", numeros.slice().reverse().join(", "));
        console.log("Números ordenados de menor a mayor: ", numeros.join(", "));
    }

}

