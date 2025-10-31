
import React, { useState } from 'react';
import { Screen } from '../types';

interface LoginScreenProps {
  onNavigate: (screen: Screen) => void;
  setUserMode: (mode: 'candidate' | 'company') => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate, setUserMode }) => {
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // For the demo, we'll just log in as a company by default
    setUserMode('company');
    onNavigate(Screen.COMPANY_DASHBOARD);
  };

  return (
    <div className="w-full h-full flex flex-col justify-center items-center text-white p-6 animate-pop-in">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
            <h1 className="text-5xl font-display font-bold text-brand-neon-blue animate-glow">
              ONE<span className="text-white">CONNECTION</span>
            </h1>
            <p className="mt-2 text-gray-300">
              {isLogin ? 'Bem-vindo(a) de volta!' : 'Crie sua conta'}
            </p>
        </div>

        <form onSubmit={handleAuth} className="flex flex-col gap-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Nome Completo"
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-neon-blue transition-all"
              required={!isLogin}
            />
          )}
          <input
            type="email"
            placeholder="E-mail"
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-neon-blue transition-all"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-neon-blue transition-all"
            required
          />

          <button
            type="submit"
            className="w-full mt-4 px-8 py-3 text-lg font-bold rounded-full bg-brand-intelligent-purple text-white hover:bg-brand-intelligent-purple/80 hover:shadow-[0_0_15px_#7C4DFF] transition-all transform hover:scale-105"
          >
            {isLogin ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>

        <div className="text-center mt-6">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-brand-neon-blue hover:underline"
          >
            {isLogin ? 'Não tem uma conta? Cadastre-se' : 'Já tem uma conta? Entre'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;