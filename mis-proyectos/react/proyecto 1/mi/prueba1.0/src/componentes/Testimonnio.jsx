import React from "react";
import '../hoja-de-estilo/Testimonnio.css';

function Testimonio(props) {
    return (

      <div className="contenedor-principal">

        <img
        className="imagen-contenedor"
        src={require(`../imagenes/Testimonio-${props.imagen}.png`)} 
        alt='Foto de' />

       {/**
        tengo que trata de hacer un props con las descripciones
        importar y esportar todos los testimonios en ventanas separadas para hacer un codigo mas limpio
        
         */
        }

        <div className="contenedor-de-texto-testimonio">
          <p className="nombre-testimonio"><strong>{props.nombre}</strong> en {props.pais} </p>
          <p className="cargo-testimonio">{props.cargo} en <strong>{props.empresa}</strong> </p>
          <p className="texto-testimonio">{props.textimonio}</p>


        </div>

      </div>
    


    );
  
}

export default Testimonio;
// en reac existen dos tipos de exportacion. la nombrada y por defecto
//La exportacion por defecto te permite decir que este es el unico componente o elemento que se va a exportar de este archivo
// y con la exportacion nombrada si podriamos exportar varios elementos de un mismo archivo
// tendriamos que expesificar cuando lo importemos cual de esos elementos queremos importar