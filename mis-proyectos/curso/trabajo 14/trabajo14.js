 //strict; //sirve para detectar errores
 
x = 10; //esto tendria que ser declarado y corregirlos a esto
// let x = 10;
'use strict';
console.log(x);

miFuncion();

function miFuncion(){
    //tambien podemos usar "use strict" dentro de bloques de código
    
    y = 15; //tendriamos que pasarlo a let y = 15;
    'use strict';
    console.log(y);
}
//'use strict';