// tipos de datos

// numericos
var edad = 24;

// string - cadena de texto
var nombre = "carlos"
var apellido = "Di Lorenzo"

//document.write(nombre + " " + apellido);
//document.write(" edad " + edad);
// array - arreglo
var amigos = ["Carlos", "Nahuel", "joaquin"];
//               0         1          2
//los valores de los arreglos se enumeran del 0 en adelante, para llamar siertos valores debes referirte a su valor numeriaco.
document.write(amigos [1]); //para aceder a los arreglos llamalos con su nombre y seguido de un corchete "[]"

// object - objeto

var Object = {
    color: "black",
    size: 12

}

// boolean - boleano
//los boleanos nos permiten almasenar datos en verdadero o falso
var boolean = true;
var boolean = false;

// undefined
// las variables indefinidas nos permiten crear una variable sin declararla para declararla luego

// null
// null nos permite anular un valor de alguna variable
//EJ
var numero = 8;
var numero = null;// asi quedaria la variable numero valiendo 0

// nan
// un valor nan es un valor invalido este valor aparese cuando quieres hacer algo fuera de la sintaxis del lenguaje
//EJ
var texto2 = "hola mundo"
document.write(texto2 * 2);
// aqui el valor de esta operacion seria invaslido porque no se puede hacer una operacion de valores numericos con un tipo de dato string