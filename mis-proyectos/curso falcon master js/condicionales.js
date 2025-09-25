
var nombre
nombre = prompt("cual es tu nombre");
edad = prompt("ingresa tu edad");

//el if es una condisional puede ser verdaro o falso.
//la traducion de if seria "y si?" , else if = "y si no?", else = si no

//if (edad >= 18 && nombre == "carlos")//codigo comentado 
//&& = and: sirve para agregar otra condicion dentro del if 

if (edad >= 18 || nombre == "carlos")
//|| = or: sirva para que habilitar el acseso si se cumplen una de las dos opciones
{
  document.write("bienvenido eres mayor de 18");
}
else if (nombre == "carlos"){
    document.write("bienvenido " + nombre)
}
else{
    document.write("no tienes 18 años");
}

// > mayor que
// < menor que
// >= mayor o igual
// <= menor o igual
// == igual que
// != distinto de
// === igual vlor del mismo tipo 
