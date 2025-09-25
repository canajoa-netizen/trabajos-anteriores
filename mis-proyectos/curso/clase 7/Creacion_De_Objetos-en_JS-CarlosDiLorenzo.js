let x = 33;
console.log(x.length);

let persona = {
    nombre: 'lucio',
    apellido: 'Park',
    email: 'Lpark@gmail.com',
    edad: 45,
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

let persona2 = new Object();
persona2.nombre = 'rodrigo';
persona2.direccion = 'Sarandi 45';
persona2.tel = '22558899';

console.log(persona2.tel);