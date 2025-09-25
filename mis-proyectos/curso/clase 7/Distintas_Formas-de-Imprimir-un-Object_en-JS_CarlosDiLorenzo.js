let persona = {
    nombre: 'dustin',
    apellido: 'rodriguezez',
    email: 'DusRodri@gmail.com',
    edad: 24,
    nombreCompleto: function(){
        return this.nombre + ' ' + this.apellido;
    },
}

persona.tel = '42375912';
persona.tel = '85647321';

console.log(persona);

delete persona.tel;

console.log(persona);

//Concatenar cada valor de cada propiedad
console.log(persona.nombre + ', ' + persona.apellido);

//for in
for(nombrePropiedad in persona){
    console.log(persona[nombrePropiedad]);
}

let personaArray = Object.values(persona);
console.log(personaArray);