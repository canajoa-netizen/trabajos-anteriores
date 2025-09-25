let persona = {
    nombre: 'thiago',
    apellido: 'Offspring',
    email: 'T.Offspring@gmail.com',
    edad: 33,
    idioma: 'es',
    get lang(){
        return this.idioma.toUpperCase();
    },
    set lang(lang){
        this.idioma = lang.toUpperCase();
    },
    get nombreCompleto(){
        return this.nombre + ' ' + this.apellido;
    },
}

console.log(persona.lang);

persona.lang = 'en';

console.log(persona.lang);
console.log(persona.idioma);