import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function Detalhes() {
  const { id } = useParams();
  const [carro, setCarro] = useState(null);

  useEffect(() => {
    api.get(`/carros/${id}`)
      .then(res => setCarro(res.data))
      .catch(() => alert('Erro ao carregar detalhes'));
  }, [id]);

  if (!carro) return <div>Carregando...</div>;

  return (
    <div className="details-card">
      <h2>{carro.marca} {carro.modelo}</h2>

      <div className="details-grid">
        <div>
          <span className="label">Ano</span>
          <span>{carro.ano}</span>
        </div>

        <div>
          <span className="label">Carroceria</span>
          <span>{carro.carroceria}</span>
        </div>

        <div>
          <span className="label">Motor</span>
          <span>{carro.motor}</span>
        </div>
      </div>

      <div className="details-actions">
        <Link className="btn" to="/">Voltar</Link>
        <Link className="btn primary" to={`/editar/${carro.id}`}>
          Editar
        </Link>
      </div>
    </div>
  );
}