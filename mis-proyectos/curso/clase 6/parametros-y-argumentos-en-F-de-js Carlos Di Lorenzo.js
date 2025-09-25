//CDL
//El objeto arguments es una variable local disponible en todas las funciones que no son funciones flecha . Puedes hacer referencia a los argumentos de una función dentro de esa función utilizando su objeto arguments 
//Declaracion funcion de tipo de exprecion 
let sumar = function (a = 4, b = 9) {
    console.log(arguments[0])
    console.log(arguments[1])
    console.log(arguments[2])
return a + b + arguments [2]
//voy a necesitar una explicacion de esto. que valores afecta el objeto arguments
}

resultado = sumar (3, 9, 8);
console.log(resultado);