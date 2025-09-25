class Persona{

    static contadorPersonas = 0;

    static get MAX_OBJ(){
        return 4;
    }

    constructor(nombre, apellido, edad){
        this._nombre = nombre;
        this._apellido = apellido;
        this._edad = edad;
        if(Persona.contadorPersonas < Persona.MAX_OBJ){
            this.idPersona = ++Persona.contadorPersonas;
        }
        else{
            console.log('Se han superado el máximo de objetos permitidos');
        }
    }
    get nombre(){
        return this._nombre;
    }
    set nombre(nombre){
        this._nombre = nombre;
    }
    get apellido(){
        return this._apellido;
    }
    set apellido(apellido){
        this._apellido = apellido;
    }
    get edad(){
        return this._edad;
    }
    set edad(edad){
        this._edad = edad;
    }

    nombreCompleto(){
        return this.idPersona + ' ' + this._nombre + ' ' + this._apellido + ' ' + this._edad;
    }
    toString(){
        return this.nombreCompleto();
    }
    static saludar(){
        console.log('saludos desde método static');
    }
    static saludar2(persona){
        console.log(persona.nombre + ' ' + persona.apellido);
    }

}



    let persona1 = new Persona('Juan', 'Perez', '44');
    console.log(persona1.toString());//get nombre
    console.log(Persona.contadorPersonas);
    
    let persona2 = new Persona('Karla', 'Ramirez', '22');
    console.log(persona2.toString());
    
    
    
    let persona3 = new Persona('Mariano', 'Gutierrez', '11');
    let persona4 = new Persona('Santiago', 'Diaz', '33');
    let persona5 = new Persona('Sara', 'Fernandez', '55');
    
    
    console.log(persona4.toString());
    console.log(persona5.toString());