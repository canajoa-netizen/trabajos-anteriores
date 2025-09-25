var amigos = ["carlos", "cesar", "arturo"];
//elementos:      1        2         3
//document.write("Tienes " + amigos.length + " Amigos");//codigo comentado
 //con la propiedad length podemos conocer la longitud de un arreglo cuantos elementos tiene un arreglo
//amigos[amigos.length] = "gaston";//codigo comentado
//de esta forma se puede agregar un elemento al ginal del arreglo

//en caso de querer agregar varios elementos al arrglo con la propiedad length deberiamos haser de este modo
//EJ
//amigos[amigos.length] = "jonny";//codigo comentado
//amigos[amigos.length] = "lucas";//codigo comentado
//FIN DE EJEMPLO.



//hay otra forma mas  prolija de por agregar elementos a un arreglo  y esa propiedad se llama push
//se usa de la siguiente manera
//EJ
//amigos.push("jonny", "lucas", "franco");
//lo que hace la propiedad push es agregar uno o varios elementos al final de la lista de elementos de tu arreglo
//FIN DE EJEMPLO.



//en caso de querer borrar el ultimo elemento de tu arreglo utilizaremos la propiedad pop de la siguiente manera
//EJ
//amigos.pop();//codigo comentado
//FIN DEL EJEMPLO.



//en caso de querer juntar dos lista de arreglos, lo hariamos usanda  la propiedad concat de la siguiente manera
//EJ
//var amigos2 = ["gaston", "jonny", "lucas", "franco"];
//var amigos3 = amigos.concat(amigos2);
//FIN DE EJEMPLO.




//tambien tenemos la propiedad join que sirbe para vividir los elementos
//EJ 
//document.write(amigos.join(" : ")); //codigo comentado
//FIN DE EJEMPLO.



//tambien es recomendable hacerlo de esta forma
//EJ
//var amigos2 = amigos.join(" / ");//codigo comentado
//document.write(amigos2);//codigo comentado
//FIN DE EJEMPLO.


//propiedad sort: se utiliza para ordenar los elementos en orden alfabetico
//EJ
var ordenados = amigos.sort();
document.write(ordenados);
//FIN DE EJEMPLO.


//document.write(amigos);


