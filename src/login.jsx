import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebaseConfig";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Verificar se já está logado ao carregar a página
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      // Se já estiver logado, redireciona diretamente para o dashboard
      navigate("/dashboard");
      return;
    }
  }, [navigate]);

  const handleLogin = async () => {
    if (!email || !senha) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    setLoading(true); // Inicia o loading

    console.log("Tentando entrar com:", email, senha);

    try {
      // Verificar se o usuário existe no Firestore
      const usuariosRef = collection(db, "usuarios");
      const q = query(usuariosRef, where("email", "==", email));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        alert("Nenhum cadastro encontrado com esse e-mail.");
        setLoading(false);
        return;
      }

      // Opcional: Verificar a senha também (se você armazenar hash da senha no Firestore)
      let userFound = false;
      querySnapshot.forEach((doc) => {
        const userData = doc.data();
        // Se você quiser verificar a senha, descomente a linha abaixo
        // if (userData.senha === senha) { // Use hash em produção!
          userFound = true;
          // Salva dados do usuário logado
          localStorage.setItem("user", JSON.stringify({ 
            email: userData.email,
            id: doc.id,
            nome: userData.nome || userData.email.split('@')[0] // Nome do usuário se existir
          }));
        // }
      });

      if (!userFound) {
        alert("Email ou senha incorretos.");
        setLoading(false);
        return;
      }

      console.log("Login realizado com sucesso!");
      
      // Redireciona para o dashboard
      navigate("/dashboard");
      
    } catch (error) {
      console.error("Erro ao verificar cadastro:", error);
      alert("Erro ao efetuar login. Tente novamente.");
    } finally {
      setLoading(false); // Para o loading
    }
  };

  // Função para pressionar Enter
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-2">Login</h1>
        <p className="text-lg text-gray-400 mb-8 text-center">Acesse sua conta</p>

        <input
          type="email"
          placeholder="Email"
          className="p-3 mb-4 w-full rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />
        
        <input
          type="password"
          placeholder="Senha"
          className="p-3 mb-6 w-full rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className={`w-full px-6 py-3 rounded-lg transition font-medium ${
            loading 
              ? 'bg-gray-600 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Entrando...
            </div>
          ) : (
            'Entrar'
          )}
        </button>

        {/* Link para cadastro (opcional) */}
        <div className="mt-6 text-center">
          <p className="text-gray-400">
            Não tem uma conta?{' '}
            <button 
              onClick={() => navigate('/cadastro')} // Se você tiver uma tela de cadastro
              className="text-blue-400 hover:text-blue-300 underline"
            >
              Cadastre-se
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;