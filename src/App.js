import React, { useState } from 'react';
import './App.css';
import NovoConteudo from './NovoConteudo';

function App() {

  const [str,setStr] = useState('oi mundo');

  function handleClick()
  {
    setStr('Olá mundo que foi carregado')
  }

  return (
    <div className="App">
      <h1>{str}</h1>
      <NovoConteudo></NovoConteudo>
      <NovoConteudo valor=" texto adicional">
      </NovoConteudo>
      <button onClick={()=>handleClick()}> Clique Para Mudar</button>
    </div>
  );
}

export default App;