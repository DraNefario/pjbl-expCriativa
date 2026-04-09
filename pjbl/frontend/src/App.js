import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lista from './pages/Lista';
import Form from './pages/Form';
import Detalhes from './pages/Detalhes';

function App() {
  return (
    <BrowserRouter>
      <header>
        <h1>Thomas Manussadjian Steinhausser</h1>
      </header>

      <Routes>
        <Route path="/" element={<Lista />} />
        <Route path="/novo" element={<Form />} />
        <Route path="/detalhes/:id" element={<Detalhes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;