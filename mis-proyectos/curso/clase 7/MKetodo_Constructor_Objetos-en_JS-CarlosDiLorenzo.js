//Funcion constructor de objetos de tipo Persona
function Persona(nombre, apellido, email){
    this.nombre = nombre;
    this.apellido = apellido;
    this.email = email;
}

let padre = new Persona('Donatelo', 'azir', 'RRodriguez@email.com');
console.log(padre);

let madre = new Persona('Sofia', 'valkiria', 'Svalki@email.com');
console.log(madre);

padre.nombre = 'ruben';

console.log(padre);
console.log(madre);