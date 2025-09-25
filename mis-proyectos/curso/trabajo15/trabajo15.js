'use strict';
/*  TRY CATCH FINALLY  */
/*
try{
    let x = 10;
    //x = 10;
    //miFuncion();
}catch(error){
    console.log(error);
}finally{
    console.log("termina la revisión de errores");
}

console.log("continuamos...");
*/

/*  THROW  */
'use strict';

let resultado = "";

try{
    if(isNaN(resultado)) throw 'No es un número';
    else if(resultado === '') throw 'Es una cadena vacía';
    else if(resultado >= 0) throw 'Valor Positivo';
    else if(resultado <= 0) throw 'Valor Negativo';
}catch(error){
    console.log(error);
    console.log(error.name);
    console.log(error.message);
}finally{
    console.log("Termina revisión de errores")
}

console.log("continuamos...");

/*

EJEMPLOS:


try...catch:
try {
   throw new Error('mi error');
} catch (err) {
  console.error(err.message);
}

//Output: mi error



try...finally:
try {
   throw new Error('mi error');
} finally {
  console.error('finally');
}

Cuando no se utiliza una declaración catch, el error no se "detecta", aun cuando se ejecute el bloque finally en el código. En cambio, el error continuará en el bloque superior try (o bloque principal).


try...catch...finally:
try {
   throw new Error('mi error');
} catch (err) {
  console.error(err.message);
} finally {
  console.error('finally');
}


uso tipico:
try {
   abrirArchivo(archivo);
   leerArchivo(archivo)
} catch (err) {
  console.error(err.message);
} finally {
  cerrarArchivo(archivo);
}



try...catch anidado:
También puedes:

Anidar una declaración try-catch dentro de un bloque try.
Puedes anidar una declaración try..catch dentro de un bloque try. Por ejemplo, para lanzar un error hacia arriba:

try {
  try {
    throw new Error('mi error');
  } catch (err) {
    console.error('interno', err.message);
    throw err;
  } finally {
    console.log('finally interno');
  }
} catch (err) {
  console.error('externo', err.message);
}

// Output: 
// interno mi error  
// finally interno 
// externo mi error

// Output:
// mi error
// finally

// Output: finally*/