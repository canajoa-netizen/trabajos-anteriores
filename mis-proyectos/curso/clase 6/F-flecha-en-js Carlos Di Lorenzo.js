//CDL
//declaracion de tipo de exprecion
let sumar = function (a, b) {return a + b};

resultado = sumar (6, 4);
console.log("El resultado es " + resultado);

const sumarFuncionTipoFlecha = (a, b) => a + b;//que acabamos de ver aca? el "=>" seria visto como igual o mayor "condicional" o como referencia de señalizacion???
resultado = sumarFuncionTipoFlecha(5, 6);
console.log("El resultado de la funcion es " + resultado);