//La propiedad arguments. length devuelve el número total de argumentos pasados a una función. Esto puede ser más o menos que el número de parametros definidos
//declaracion de la funcion
function miFuncion(a, b) {
    console.log(arguments.length);
    return a + b;
}


//llamado a la funcion
let resultado = miFuncion (5, 8);
console.log("El resultado de la funcion es " + resultado);


// declaracion funcion de tipo exprecion 
let sumar = function (a, b) {return a + b};
resultado = sumar (9, 5);
console.log("El resultado de la funcion es " + resultado);

(function (a, b) {
    console.log("Ejecutando la funcion: " + (a + b));
}) (1, 7);
console.log(typeof miFuncion);//que es typeof??

var miFubcionTexto = miFuncion.toString();
console.log(miFubcionTexto);//hay datos indefinidos en estas dos lineas?