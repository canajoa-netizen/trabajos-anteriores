class Persona{

    static contadorPersonas = 0;

    static get MAX_OBJ(){
        return 4;
    }

    constructor(nombre, apellido, edad){
        this._nombre = nombre;
        this._apellido = apellido;
        this._edad = edad;
        this._idPersona = ++Persona.contadorPersonas;
       // if(Persona.contadorPersonas < Persona.MAX_OBJ){
       //    this.idPersona = ++Persona.contadorPersonas;
      //  } 
      //  else{
      //      console.log('Se han superado el máximo de objetos permitidos');
      //  }
    }
	
	 
	 get idPersona(){
         return this._idPersona;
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
        return this._idPersona + ' ' + "nombre: "  + this._nombre + ' ' + "Apellido: " + this._apellido + ' ' + "Edad: " + this._edad;
    }
    toString(){
        return this.nombreCompleto();
    }

}

class Empleado extends Persona{

    
   // static contadorEmpleado = 0;
    
   // static get MAX_OBJ(){
     //   return 5;
    //}
   
   //static get this._idEmpleado = contadorEmpleado;
    


    

    constructor(nombre, apellido, sueldo){
        super(nombre, apellido);
        this._sueldo = sueldo;
		//while(Empleado.contadorEmpleado < this.idEmpleado){
    //Empleado.contadorEmpleado++;
//}

       
    }
    

    get sueldo(){
        return this._sueldo;
    }
    set sueldo(sueldo){
        this.sueldo = sueldo;
    }
    
    datoEmpleado(){
        return "Empleado/a: " + this._nombre + ' ' + "Apellido: " + this._apellido + ' ' + "Sueldo Mensual: " + this._sueldo;
    }
}


class Cliente extends Persona{
    static contadorClientes = 0;

    constructor(nombre, apellido, edad, fechaRegistro){
        super(nombre, apellido, edad);
        this._idCliente = ++Cliente.contadorClientes;
        this._fechaRegistro = fechaRegistro;
    }

    get idCliente(){
        return this._idCliente;
    }

    get fechaRegistro(){
        return this._fechaRegistro;
    }

    set fechaRegistro(fechaRegistro){
        this._fechaRegistro = fechaRegistro;
    }

    toString(){
        return `${super.toString()} cliente numero  ${this._idCliente} fecha de registro ${this._fechaRegistro}`;
    }
}



let persona1 = new Persona('Juan', 'Perez', '44');
console.log(persona1.toString());



let persona2 = new Persona('Karla', 'Ramirez', '22');
console.log(persona2.toString());


let persona3 = new Persona('Mariano', 'Gutierrez', '11');
let persona4 = new Persona('Santiago', 'Diaz', '33');
let persona5 = new Persona('Sara', 'Fernandez', '55');

console.log(persona3.toString());
console.log(persona4.toString());
console.log(persona5.toString());

console.log(Persona.contadorPersonas);

let cliente1 = new Cliente('juan', 'mendez', 30, new Date());
console.log( cliente1.toString() );

let cliente2 = new Cliente('Martin', 'lagos', 38, new Date());
console.log(cliente2.toString());


let empleado1 = new Empleado('María', 'Jimenez', '60.000');
console.log(empleado1.datoEmpleado());

let empleado2 = new Empleado('Mauricio', 'Martinez', '67.000');
console.log(empleado2.datoEmpleado());

let empleado3 = new Empleado('Martina', 'Idalgo', '77.000');
console.log(empleado3.datoEmpleado());

let empleado4 = new Empleado('Abel', 'Lopez', '88.000');
console.log(empleado4.datoEmpleado());

let empleado5 = new Empleado('Jose', 'Laport', '90.000');
console.log(empleado5.datoEmpleado());

