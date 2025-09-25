
import './App.css';

import logoCalculadora from './imagenes/R.png';
import './holjas-de-estilo/boton.css'; 
import Boton from './componentes/boton';
import Pantalla from './componentes/pantalla';
import BotonClear from './componentes/botonClear';
import { useState } from 'react'; //useState es para poder usar estados en react
import { evaluate } from 'mathjs';//descargamos e importamos math.npm y usamos su evento evaluate



function App() {

  const [input, setInput] = useState ('');//input es lo que hay en pantalla. setinput es lo que se agrega a pantalla 
  
  const agregarInput = val => {
      setInput(input + val);
   
  };

  const calcularResultado = () => {
    if (input) {
      setInput(evaluate(input));
    } else {
      alert("por favor ingrese valores para realizar los calculos");
    }
    
  };

  return (
    <div className='App'>
   <div className='app-logo-contenedor'>

   <img
    src={logoCalculadora}
    className='app-logo'

    alt='logo de la App'
    />

     


   </div>
   <div className='contenedor-calculadora'>
    <Pantalla input={input} /> 

    <div className='fila'>

      <Boton manejarClic={agregarInput}>1</Boton>
      <Boton manejarClic={agregarInput}>2</Boton>
      <Boton manejarClic={agregarInput}>3</Boton>
      <Boton manejarClic={agregarInput}>+</Boton>

    </div>
    <div className='fila'>
      <Boton manejarClic={agregarInput}>4</Boton>
      <Boton manejarClic={agregarInput}>5</Boton>
      <Boton manejarClic={agregarInput}>6</Boton>
      <Boton manejarClic={agregarInput}>-</Boton>

    </div>
    <div className='fila'>

      <Boton manejarClic={agregarInput}>7</Boton>
      <Boton manejarClic={agregarInput}>8</Boton>
      <Boton manejarClic={agregarInput}>9</Boton>
      <Boton manejarClic={agregarInput}>*</Boton>

    </div>
    <div className='fila'>

      <Boton manejarClic={calcularResultado}>=</Boton>
      <Boton manejarClic={agregarInput}>0</Boton>
      <Boton manejarClic={agregarInput}>.</Boton>
      <Boton manejarClic={agregarInput}>/</Boton>

    </div>
    <div className='fila'>

      <BotonClear manejarClear={()=> setInput('')} >
        Borrar
        </BotonClear>
      
      </div> 



   </div>
    </div>
  );
  }
export default App;



//linea 34 primer input es un props y el segundo es una variable



//comentario una linea

/*
comentasrio
varias
lineas

*/
