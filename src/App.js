import profile from './profile.jpeg';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import './App.css';
import { useState } from 'react';

function App() {
  const [email, setEmail] = useState(null);
  const [nombre, setNombre] = useState("Usuario");
  return (
    <div className="App">
      <header className="App-header">
      {email === null && 
        <div>
          <img src={profile} className="App-logo" alt="logo" />
          <h1>ANÁLISIS Y DISEÑO DE SOFTWARE</h1>
          <h2>Alumno(a): Santillan Fuentes Jesus Emilio</h2>
          <a class="App-link" href="http://www.linkedin.com/in/jesus-santillan-4b8b663a4?authuser=1" target="_blank" rel="noopener noreferrer">   LINKED IN DE MI PROFILE</a>
          <br></br>
          <a class="App-link" href="https://jesus-santillan.github.io/documentacion.html" target="_blank" rel="noopener noreferrer">DOCUMENTACION PARCIAL 1</a>
          <br></br>
          <a class="App-link" href="https://jesus-santillan.github.io/documentacion_2.html" target="_blank" rel="noopener noreferrer">DOCUMENTACION PARCIAL 2</a>
          <div style={{ margin: '20px', width: '100%'}}>
            <GoogleLogin  useOneTap  onSuccess={(credentialResponse)=> {
                const prt=JSON.stringify(jwtDecode(credentialResponse.credential));
                const header = JSON.parse(prt);
                const payload = JSON.parse(prt);
                if(jwtDecode(credentialResponse.credential)){
                  setEmail(payload.email);
                  setNombre(payload.name);
                }
                setEmail(payload.email);
                setNombre(payload.name);
                console.log(email);
                console.log(nombre);
              console.log(credentialResponse)}} onError={() => {
              <div className="App">
                <header className="App-header">
                  <h1>No se pudo realizar la coneccion con el login de google</h1>
                </header>
              </div>}} />
            </div>
        </div>
          }
        {email != null && 
          <div>
            <img src={profile} className="App-logo-2" alt="logo" />
            <h1>Bienvenido(a), {nombre}</h1>
            <h2>EVALUACIÓN PARCIAL 3</h2>
            <a href="https://jesus-santillan.github.io/trabajo_ers.docx" download="trabajo_ers.docx" >
              <button href="https://jesus-santillan.github.io/trabajo_ers.docx">DESCARGAR DOCUMENTO ERS DEL PROYECTO</button>
            </a>
            <br></br>
            <a href="https://utd-team-oqq4zx3z.atlassian.net/jira/software/projects/MEORGANIZO/boards/34" download="trabajo_ers.docx" >
            <button>TABLERO JIRA PROYECTO </button>
            </a>
            <br></br>
            <button onClick={() => {setEmail(null); }}>CERRAR SESION PARCIAL 3</button>
            </div>}
      </header>
    </div>
  );
}

/*
*/

export default App;
