import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Cadastro from "./cadastro"; // Certifique-se de que o nome e o caminho estão corretos
import Login from "./login";
import Dashboard from "./Dashboard"; // Importando a nova tela




function Home() {
  const handleLogin = () => {
    console.log("Botão de Entrar foi clicado!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white flex flex-col items-center">
      <main className="flex flex-col items-center text-center px-6 py-20 max-w-screen-lg">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
          Suas Memórias, <br />
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Protegidas para Sempre
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Armazene, organize e proteja suas imagens pessoais com segurança militar.
          Acesse suas memórias de qualquer lugar, a qualquer momento.
        </p>

        <div className="flex space-x-4">
          <Link to="/cadastro">
            <button className="bg-white text-purple-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Cadastre-se aqui
            </button>
          </Link>

          <Link to="/login">
            <button onClick={handleLogin} className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Entrar
            </button>

          </Link>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}


export default App;