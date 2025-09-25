
02 - Agregar Métodos a Objetos en JavaScript // Carlos Di Lorenzo

let x = 33;
console.log(x.length);

let persona = {
    nombre: 'Chester',
    apellido: 'Marquez',
    email: 'MMarquez@gmail.com',
    edad: 28,
    nombreCompleto: function(){
        return this.nombre + ' ' + this.apellido;
    },
}

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.apellido);
console.log(persona.email);
console.log(persona.nombreCompleto());

console.log(persona);