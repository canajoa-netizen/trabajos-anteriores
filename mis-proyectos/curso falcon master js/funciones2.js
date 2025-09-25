var suma = function (Numero1, Numero2) {
    //document solo resive valor strin para pasarlo a valor numerico vamos a tener que usar la funcion parsefloat o parseint
    //parseFloat resibe datos en decimales
    //parseint resibe datos enteros
    var Numero1 = parseFloat(document.getElementById("Numero1").value);
    var Numero2 = parseFloat(document.getElementById("Numero2").value);

    var resultado = Numero1 + Numero2;
    return resultado;




}