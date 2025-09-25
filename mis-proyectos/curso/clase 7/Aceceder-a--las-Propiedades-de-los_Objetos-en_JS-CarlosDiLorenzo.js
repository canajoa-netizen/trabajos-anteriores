let persona = {
     nombre: 'lucas',
    apellido: 'Bizkit',
    email: 'LBizkit_kpo@gmail.com',
    edad: 17,
    nombreCompleto: function(){
        return this.nombre + ' ' + this.apellido;
    },
}

console.log(persona.nombre);
console.log(persona['email']);

//for in
for(nombrePropiedad in persona){
    console.log(nombrePropiedad);
    console.log(persona[nombrePropiedad]);
    }


  