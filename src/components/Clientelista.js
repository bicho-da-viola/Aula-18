function ClienteLista({ clientes, onEditar, onExcluir }) {
  return (
    <table className="table table-striped">
      <thead className="table-dark">
        <tr>
          <th>Nome</th>
          <th>Email</th>
          <th>Telefone</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        {clientes.map((c, index) => (
          <tr key={index}>
            <td>{c.nome}</td>
            <td>{c.email}</td>
            <td>{c.telefone}</td>

            <td>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => onEditar(index)}
              >
                Editar
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => onExcluir(index)}
              >
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ClienteLista;