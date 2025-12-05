import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function EsqueciSenha() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Recuperação solicitada para:', email);
    alert('O Corvo da Noite enviará o link de recuperação para seu email (simulado)!');
    // Aqui você faria a lógica de envio de email
  };

  return (
    <div className="container" style={{maxWidth: '400px'}}>
      <h2>Pacto com Quan Chi (Recuperar Senha)</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label style={{display: 'block', marginBottom: '5px'}}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite seu email"
            required
          />
        </div>
        <button type="submit" style={{width: '100%', marginTop: '15px'}}>
          Enviar Link de Recuperação
        </button>
      </form>
      <p style={{textAlign: 'center', marginTop: '20px'}}>
        <Link to="/login">Voltar para o Login</Link>
      </p>
    </div>
  );
}

export default EsqueciSenha;