import React from "react";
import '../holjas-de-estilo/pantalla.css';

const Pantalla = ({input}) => ( /* ({input}) = (props.input)  input = el valor ingresado por el usuario */ 
<div className='input'>
{input}
</div>
);

export default Pantalla;

/* definir un componente como una funcion flecha 

const Pantalla = ({input}) => ( 
<div className='input'>
{input}
</div>

*/ 