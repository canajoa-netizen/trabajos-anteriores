let persona = {
    nombre: 'jorge',
    apellido: 'suarez',
    email: 'jsuarez_kpo@gmail.com',
    edad: 14,
    nombreCompleto: function(){
        return this.nombre + ' ' + this.apellido;
    },
}

persona.tel = '33551122';
persona.tel = '57498321';

console.log(persona);

delete persona.tel;

console.log(persona);