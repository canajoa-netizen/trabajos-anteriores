class Producto{

    static contadorProductos = 0;

    static get MAX_OBJ(){
        return 5;
    }

    constructor(nombre, precio){
        this._nombre = nombre;
        this._precio = precio;
        this._idProductos = ++Producto.contadorProductos;
    }
	
	 
	 get idProductos(){
        return this._idProductos;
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

    
   // toString(){
     //   return `idProducto: ${this._idProducto}, nombre: ${this._nombre}, precio: $${this._precio}`;
    //}


   DatosDelProducto(){
        return "IdProducto " + this._idProductos + '  ' + "Nombre: "  + this._nombre + ' ' + "Precio: " + this._precio;
    }
    toString(){
        return this.DatosDelProducto();
    }

}


class orden{

    static contadorProductos = 0;

    static get MAX_OBJ(){
        return 5;
    }

    constructor( idOrden, nombre){
        this._idOrden = idOrden;
        this._nombre = nombre;

        if(Orden.contadorProductos < Orden.MAX_OBJ){
           this.idOrden = ++Orden.contadorProductos;
        } 
        else{
            console.log('Se han superado el máximo de Productos permitidos');
        }
    }
	
	 
	 get idOrden(){
         return this._idOrden;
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

    //nombreCompleto(){
      //  return this._idPersona + ' ' + "nombre: "  + this._nombre + ' ' + "Apellido: " + this._apellido + ' ' + "Edad: " + this._edad;
    //}
 

}




let producto1 = new Producto ('batidora ', '13000' );

let producto2 = new Producto('mochila ', '9000' );
let producto3 = new Producto('campera ', '11000' );
let producto4 = new Producto('freidora ', '16000' );
let producto5 = new Producto('Matafuego ', '8000' );
let producto6 = new Producto('parlantes ', '15000' );
let producto7 = new Producto('piloto ', '10000' );
let producto8 = new Producto('luz auxiliar ', '7000' );


console.log(producto1.toString());
console.log(producto2.toString());
console.log(producto3.toString());
console.log(producto4.toString());
console.log(producto5.toString());
console.log(producto6.toString());
console.log(producto7.toString());
console.log(producto8.toString());