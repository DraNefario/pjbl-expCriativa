import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api';

export default function Form() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    marca: '',
    modelo: '',
    ano: '',
    carroceria: '',
    motor: ''
  });

  useEffect(() => {
    if (id) {
      api.get(`/carros/${id}`)
        .then(res => setForm(res.data))
        .catch(() => alert('Erro ao carregar carro'));
    }
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.marca || !form.modelo || !form.ano) {
      alert('Preencha marca, modelo e ano');
      return;
    }

    const request = id
      ? api.put(`/carros/${id}`, form)
      : api.post('/carros', form);

    request
      .then(() => {
        alert('Carro salvo com sucesso');
        navigate('/');
      })
      .catch(() => alert('Erro ao salvar'));
  }

  return (
    <div className="form-card">
      <h2>{id ? 'Editar carro' : 'Novo carro'}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Marca *</label>
          <input
            name="marca"
            value={form.marca}
            onChange={handleChange}
            placeholder="Ex: Toyota"
          />
        </div>

        <div className="form-group">
          <label>Modelo *</label>
          <input
            name="modelo"
            value={form.modelo}
            onChange={handleChange}
            placeholder="Ex: Corolla AE102"
          />
        </div>

        <div className="form-group">
          <label>Ano *</label>
          <input
            name="ano"
            type="number"
            value={form.ano}
            onChange={handleChange}
            placeholder="Ex: 1997"
          />
        </div>

        <div className="form-group">
          <label>Carroceria</label>
          <input
            name="carroceria"
            value={form.carroceria}
            onChange={handleChange}
            placeholder="Ex: Sedan"
          />
        </div>

        <div className="form-group">
          <label>Motor</label>
          <input
            name="motor"
            value={form.motor}
            onChange={handleChange}
            placeholder="Ex: 1.8 16V"
          />
        </div>

        <div className="form-actions">
          <Link to="/" className="btn">Cancelar</Link>
          <button type="submit" className="btn primary">
            {id ? 'Salvar alterações' : 'Cadastrar'}
          </button>
        </div>
      </form>
    </div>
  );
}