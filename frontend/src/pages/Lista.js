import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Lista() {
  const [carros, setCarros] = useState([]);
  const [loading, setLoading] = useState(true);

  function carregar() {
    setLoading(true);
    api.get('/carros')
      .then(res => setCarros(res.data))
      .catch(() => alert('Erro ao carregar carros'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    carregar();
  }, []);

  function excluir(id) {
    if (!window.confirm('Excluir este carro?')) return;

    api.delete(`/carros/${id}`)
      .then(() => {
        alert('Carro excluído');
        carregar();
      })
      .catch(() => alert('Erro ao excluir'));
  }

  if (loading) return <div>Carregando...</div>;

  return (
  <>
    <div className="top-bar">
      <h2>Carros cadastrados</h2>
      <Link to="/novo" className="btn primary">+ Novo carro</Link>
    </div>

    <div className="grid">
      {carros.map(c => (
        <div className="card" key={c.id}>
          <div className="card-title">
            <strong>{c.marca}</strong>
            <span>{c.modelo}</span>
          </div>

          <div className="card-info">
            <span>{c.ano}</span>
            <span>{c.carroceria}</span>
            <span>{c.motor}</span>
          </div>

          <div className="actions">
            <Link className="btn" to={`/detalhes/${c.id}`}>Detalhes</Link>
            <Link className="btn" to={`/editar/${c.id}`}>Editar</Link>
            <button className="btn danger" onClick={() => excluir(c.id)}>
              Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  </>
);
}