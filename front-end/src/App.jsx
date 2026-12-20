import { useState, useEffect } from 'react'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [novaTarefa, setNovaTarefa] = useState('')

  // URL apontando para a API via Nginx (porta 3000)
  const API_URL = 'http://localhost:3000/tarefas'

  useEffect(() => {
    carregarTarefas()
  }, [])

  const carregarTarefas = async () => {
    try {
      const res = await fetch(API_URL)
      const data = await res.json()
      setTarefas(data)
    } catch (err) {
      console.error('Erro ao carregar tarefas:', err)
    }
  }

  const adicionarTarefa = async (e) => {
    e.preventDefault()
    if (!novaTarefa.trim()) return

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto: novaTarefa }),
      })
      if (res.ok) {
        setNovaTarefa('')
        carregarTarefas()
      }
    } catch (err) {
      console.error('Erro ao adicionar tarefa:', err)
    }
  }

  const eliminarTarefa = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (res.ok) {
        carregarTarefas()
      }
    } catch (err) {
      console.error('Erro ao eliminar tarefa:', err)
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <h1 className="text-center mb-4">Lista de Tarefas</h1>
      
      <form onSubmit={adicionarTarefa} className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Digite uma nova tarefa..."
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">Adicionar</button>
      </form>

      <ul className="list-group">
        {tarefas.map((t) => (
          <li key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span style={{ textDecoration: t.concluida ? 'line-through' : 'none' }}>
              {t.texto}
            </span>
            <button className="btn btn-danger btn-sm" onClick={() => eliminarTarefa(t.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App