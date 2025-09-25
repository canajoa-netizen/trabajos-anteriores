import React from "react";
import '../holjas-de-estilo/bonoClear.css';
const BotonClear = (props) => (

    <div className='boton-clear' onClick={props.manejarClear}>

        {props.children}

    </div>

)

export default BotonClear;