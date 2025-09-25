let persona = {
    nombre: 'Tobias',
    apellido: 'Grace',
    email: 'TGrace@gmail.com',
    edad: 28,
    get nombreCompleto(){
        return this.nombre + ' ' + this.apellido;
    },
}

console.log(persona.nombreCompleto);