
import './App.css';
import Testimonnio from './componentes/Testimonnio.jsx' ;

function App() {
  return (
    <div className="App">
      <div className='contenedor-1'>
      <h1>Esto es lo que dicen nuestros ex alumnos sobre freeCodeCamp:</h1>
   <Testimonnio 
   nombre='Emma Bostian'
   pais='Suecia'
   imagen='Emma-'
   cargo='Ingeniera en software'
   empresa='Spotify'
   textimonio='"Siempre he tenido problemas para aprender JavaScript. He tomado muchos cursos, pero el curso de freeCodeCamp fue el que se quedó. Estudiar JavaScript, así como estructuras de datos y algoritmos en freeCodeCamp me dio las habilidades y la confianza que necesitaba para conseguir el trabajo de mis sueños como ingeniero de software en Spotify"'/>


<Testimonnio 
   nombre='Shawn Wang'
   pais='Singapur'
   imagen='Shawn-'
   cargo='Ingenier en software'
   empresa='Amazon'
   textimonio='"Da miedo cambiar de carrera. Solo gané confianza en que podía codificar trabajando a través de los cientos de horas de lecciones gratuitas en freeCodeCamp. En un año tenía un trabajo de seis cifras como ingeniero de software. freeCodeCamp cambió mi vida."'/>



   <Testimonnio
   nombre='Sarah Chima '
   pais='Nigeria'
   imagen='Sarah-'
   cargo='Ingeniera en software'
   empresa='ChatDesk'
   textimonio='"freeCodeCamp fue la puerta de entrada a mi carrera como desarrollador de software. El plan de estudios bien estructurado llevó mis conocimientos de codificación de un nivel principiante total a un nivel muy seguro. Era todo lo que necesitaba para conseguir mi primer trabajo de desarrollo en una empresa increíble".'

   />
   </div>
    {/* la linea que observamos arriba permite retornar lo que se codio en la ventana Testimonio
   pero si no importamos el archivo  la carpeta app.js no va a saber de la existencia de dicho archivo
    */} 
    </div>
  );
}

export default App;
 