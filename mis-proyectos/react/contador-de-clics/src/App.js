
import './App.css';

import Boton from './componentes/boton';
import Contador from './componentes/contador';

import logocontador from './imagenes/logocontador.png';

import { useState } from 'react';




function App() {

  const [numclics, setNumclics] = useState (0);

  const manejarClic = () => {
    setNumclics(numclics + 1);
  }

  const reinicarContador = () => {
    setNumclics(numclics - numclics);
  }

  return (
    <div className='App'>
      <div className= 'freecodecamp-logo-contenedor'>
        <img
        className='contador-logo'
        src={logocontador}
        alt='logo de contador'
        />
      </div>
      <br />
      <br />
      <div className='contenedor principal'>
       
        <Contador
        numclics={numclics}

        />

        <Boton
        texto='clic' 
        esBotonDeClick={true}
        manejarClic={manejarClic}
        />




        <Boton
        texto='reiniciar'
        esBotonDeClick={false}
        manejarClic={reinicarContador}
         />


      </div>
    </div> 
  ); 
}



export default App;
