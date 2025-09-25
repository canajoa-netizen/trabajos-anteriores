
// (V) = variable

//(C) = condicional

//(E) = ejecucion

// ++ = incremento

// i = es la variable
// i = 1 (valor de la variable)

//despues de designarle el valor a la variable hay que designarle una condicion

//(C) se ejecuta mientras una condicion sea verdadera.
//la condicion se cumple mientras la (V) i sea menor igual a 10
//decir eso es igual a decir. i <= 10; 

var dias = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];
//for(i = 0; i <= 10; i++){ //CODIGO COMENTADO
//   (V)     (C)    (E)
//    document.write( "oh yeah!" + "<br>"); //CODIGO COMENTADO
//} //CODIGO COMENTADO

for(i = 0; i <= dias.length - 1; i++){
document.write( dias[i] + "<br>");

}

