import { useState } from "react";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebaseConfig"; // Certifique-se de ter configurado corretamente esse arquivo!

function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = async () => {
    // Verifica se todos os campos foram preenchidos
    if (!nome || !email || !senha) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    console.log("Botão foi clicado!");
    console.log("Dados enviados:", { nome, email, senha });

    try {
      // Verificar se o usuário já está cadastrado
      const usuariosRef = collection(db, "usuarios");
      const q = query(usuariosRef, where("email", "==", email));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        alert("Já existe um cadastro com esse e-mail.");
        return;
      }

      // Se o usuário não existir, cadastra um novo
      await addDoc(usuariosRef, {
        nome,
        email,
        senha,
      });

      alert("Cadastro realizado com sucesso!");
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold">Cadastro</h1>
      <p className="text-lg text-gray-400 mb-8">Preencha suas informações para se cadastrar.</p>

      <input
        type="text"
        placeholder="Nome"
        className="p-2 mb-4 w-64 rounded bg-gray-700"
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        className="p-2 mb-4 w-64 rounded bg-gray-700"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Senha"
        className="p-2 mb-6 w-64 rounded bg-gray-700"
        onChange={(e) => setSenha(e.target.value)}
      />

      <button onClick={handleSubmit} className="bg-purple-600 px-6 py-2 rounded-lg hover:bg-purple-700 transition">
        Criar Conta
      </button>
    </div>
  );
}

export default Cadastro;