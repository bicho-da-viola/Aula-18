import logo from './logo.svg';
import './App.css';
import ClienteForm from './components/ClienteForm';
import ClienteLista from './components/Clientelista';
import { useEffect, useState } from 'react';

function App() {
  const [clientes,setClientes] = useState([])
  const [indiceEdicao,setIndiceEdicao] = useState(null)

  useEffect(()=>{
    localStorage.setItem("clientes",JSON.stringify(clientes))
  },[clientes])

  function salvar(cliente){
    if(indiceEdicao !== null){
      const novaLista = clientes.map((c,i)=>
        i === indiceEdicao ? cliente : c
      )
      setClientes(novaLista)
      setIndiceEdicao(null)
    }else{
      setClientes([...clientes,cliente])
    }
  }

  function excluir(index){
    setClientes(clientes.filter((_,i)=>i !== index))
  }

  function editar(index){
    setIndiceEdicao(index)
  }

  return (
    <div className="container mt-4">
      <h2 className="titulo">Cadastro Profissional de Clientes</h2>

      <ClienteForm
        onSalvar={salvar}
        clienteEditando={clientes[indiceEdicao]}
      />

      <ClienteLista
        clientes={clientes}
        onEditar={editar}
        onExcluir={excluir}
      />
    </div>
  );
}

export default App;