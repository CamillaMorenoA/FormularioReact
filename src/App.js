import React, { useState } from "react";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [poder, setPoder] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [pokemons, setPokemons] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !tipo || !descricao || !poder) {
      setMensagem("🚨 Preencha todos os campos!");
      return;
    }

    const novoPokemon = { nome, tipo, descricao, poder };
    setPokemons([...pokemons, novoPokemon]);

    setMensagem("✅ Pokémon cadastrado!");
    setNome("");
    setTipo("");
    setDescricao("");
    setPoder("");
  };

  return (

    <div className="container">

     <img src="/image.png" alt="Descrição curta da imagem" />
     
      <h1>Cadastro de Pokémons</h1>

      <form onSubmit={handleSubmit} className="formulario">
        <label>Nome:</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome do Pokémon"
        />

        <label>Tipo:</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Selecione</option>
          <option value="🔥 Fogo">🔥 Fogo</option>
          <option value="💧 Água">💧 Água</option>
          <option value="🌱 Grama">🌱 Grama</option>
          <option value="⚡ Elétrico">⚡ Elétrico</option>
          <option value="🧠 Psíquico">🧠 Psíquico</option>
          <option value="🪨 Pedra">🪨 Pedra</option>
        </select>

        <label>Descrição:</label>
        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Descreva o Pokémon"
        />

        <label>Poder (0 a 100):</label>
        <input
          type="number"
          value={poder}
          min="0"
          max="100"
          onChange={(e) => setPoder(e.target.value)}
        />

        <button type="submit">Cadastrar Pokémon</button>
      </form>

      {mensagem && <p className="mensagem">{mensagem}</p>}

      {pokemons.length > 0 && (
        <div className="lista">
          <h2>📋 Pokémons Cadastrados:</h2>
          <ul>
            {pokemons.map((p, index) => (
              <li key={index}>
                <strong>{p.nome}</strong> — {p.tipo} — Poder: {p.poder}
                <br />
                <em>{p.descricao}</em>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
