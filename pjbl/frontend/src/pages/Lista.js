import { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function Lista() {
  const [carros, setCarros] = useState([]);

  useEffect(() => {
    api.get('/carros').then(res => setCarros(res.data));
  }, []);

  return (
    <div>
      <h2>carros</h2>
      <Link to="/novo">Novo</Link>
      {carros.map(l => (
        <div key={l.id}>
          {l.titulo}
          <Link to={`/detalhes/${l.id}`}>Ver</Link>
        </div>
      ))}
    </div>
  );
}