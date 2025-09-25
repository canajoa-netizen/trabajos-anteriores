let persona1 = {
    nombre: 'Juan',
    apellido: 'Perez',
    nombreCompleto: function(titulo, tel){
        return titulo + ': ' + this.nombre + ' ' + this.apellido + ', ' + tel;
    }
}

let persona2 = {
    nombre: 'Carlos',
    apellido: 'Lara'
}

//Uso de apply para usar
//el metodo personal.nombreCompleto con los datos del persona2
console.log(persona1.nombreCompleto('Lic', '66554433') );

let arreglo = ['Ing', '55443322'];
console.log(persona1.nombreCompleto.apply(persona2, arreglo) );