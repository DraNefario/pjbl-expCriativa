import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lista from './pages/Lista';
import Form from './pages/Form';
import Detalhes from './pages/Detalhes';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <h1>Garagem</h1>
          <span>Thomas Manussadjian Steinhausser</span>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<Lista />} />
            <Route path="/novo" element={<Form />} />
            <Route path="/editar/:id" element={<Form />} />
            <Route path="/detalhes/:id" element={<Detalhes />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;