class Producto{

    static contadorProductos = 0;

    

    constructor(nombre, precio){
        this._nombre = nombre;
        this._precio = precio;
        this._idProducto = ++Persona.contadorProductos;
     


    }
	
	 
	 get _idProducto(){
         return this._idProducto;
     }
	 
    get nombre(){
        return this._nombre;
    }
    set nombre(nombre){
        this._nombre = nombre;
    }
    get precio(){
        return this._precio;
    }
    set precio(precio){
        this._precio = precio;
    }
    
    toString(){
       return this._idProducto + "producto " + this._nombre + "Precio " + this._precio;
    }

}




class orden{

    static contadorPersonas = 0;

    static get MAX_OBJ(){
        return 5;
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
 

}



let producto1 = new producto("batidora", "$13000" );

let producto2 = new producto("mochila", "$9,000" );
let producto3 = new producto("campera", "$11,000" );
let producto4 = new producto("freidora", "$16,000" );
let producto5 = new producto("Matafuego", "$8,000" );
let producto6 = new producto("parlantes", "$15,000" );
let producto7 = new producto("piloto", "$10,000" );
let producto8 = new producto("luz auxiliar", "$7,000" );


console.log(producto1.toString());
console.log(producto2.toString());
console.log(producto3.toString());
console.log(producto4.toString());
console.log(producto5.toString());
console.log(producto6.toString());
console.log(producto7.toString());
console.log(producto8.toString());






