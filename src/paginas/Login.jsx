import { useState } from "react";
 import { useNavigate } from "react-router-dom";
import { salvarSessao } from "../auth.js";
import "../estilo.css";

const API = "http://localhost:3001";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(null);
  const navegar = useNavigate();

  // TODO (passo 3): verifique o usuário na API e guarde a sessão.
  async function entrar(e) {
    e.preventDefault();
    setErro(null);
       const resp = await fetch(API + "/usuarios");
     const usuarios = await resp.json();
    const usuario = usuarios.find(
     (u) => u.email === email && u.senha === senha
    );
    if (!usuario) { setErro("E-mail ou senha incorretos."); return; }
     salvarSessao({ token: "tok_" + usuario.id, nome: usuario.nome });
     navegar("/");
  }

  return (
    <div className="login">
      <h1>Portal do Aluno</h1>
      <p className="login-sub">Entre para ver suas redações</p>
      <form onSubmit={entrar}>
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <button>Entrar</button>
      </form>
      {erro && <p className="erro">{erro}</p>}
      <p className="login-dica">Teste: aluno@portal.com / 1234</p>
    </div>
  );
}
