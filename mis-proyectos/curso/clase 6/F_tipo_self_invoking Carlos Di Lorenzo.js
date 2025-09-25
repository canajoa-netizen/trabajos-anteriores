//declaracion de la funcion
function miFuncion(a, b) {
    return a + b;
}

//llamado de foncion
let resultado = miFuncion (9, 4);
console.log("El resultado de esta funcion es " + resultado);


//declaracion funcion  de tipo exprecion 
let sumar = function (a, b) {
    return a + b
};

resultado = sumar (5, 8);
console.log("el resultado de la funcion es " + resultado);


(function (a, b) {
    console.log("Ejecutando la funcion: " + (a + b));
}) (6, 7);