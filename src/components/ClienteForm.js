import { useEffect, useState } from "react";

function ClienteForm({onSalvar,clienteEditando}){
    const [nome,setNome] = useState("")
    const [email,setEmail] = useState("")
    const [telefone,setTelefone] = useState("")
    const [erro,setErro] = useState("")

    useEffect(()=>{
        if(clienteEditando){
            setNome(clienteEditando.nome)
            setEmail(clienteEditando.email)
            setTelefone(clienteEditando.telefone)
        }
    },[clienteEditando])

    function mascaraTelefone(valor){
        valor = valor.replace(/\D/g,"")
        if(valor.length <= 10){
            return valor.replace(/(\d{2})(\d{4})(\d{0,4})/,"($1) $2-$3")
        }else{
            return valor.replace(/(\d{2})(\d{5})(\d{0,4})/,"($1) $2-$3")
        }
    }
    function handleTelefone(e){
        setTelefone(mascaraTelefone(e.target.value))
    }
    function validar(){
        if(!nome || !email || !telefone){
            setErro("Preencha todos os campos")
            return false
        }
        if(!email.includes("@")){
            setErro("Email inválido")
        }
        setErro("")
        return true
    }
    function handleSubmit(e){
        e.preventDefault()
        if(!validar()) return
        onSalvar({nome,email,telefone})
        setNome("")
        setEmail("")
        setTelefone("")
    }
    return (
    <form onSubmit={handleSubmit} className="card p-3 shadow mb-4">
      <h4>Cliente</h4>

      {erro && <div className="alert alert-danger">{erro}</div>}

      <input
        className="form-control mb-2"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Telefone"
        value={telefone}
        onChange={handleTelefone}
      />

      <button className="btn btn-success">
        Salvar Cliente
      </button>
    </form>
  )

}
export default ClienteForm