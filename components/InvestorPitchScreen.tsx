
import React from 'react';
import { Screen } from '../types';

interface InvestorPitchScreenProps {
  onNavigate: (screen: Screen) => void;
}

const InvestorPitchScreen: React.FC<InvestorPitchScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center text-white p-6 animate-pop-in bg-brand-deep-blue">
      <div className="w-full max-w-sm text-center">
        
        {/* Main Pitch Content for Investor */}
        <div className="mb-12">
            <h1 className="text-5xl font-display font-bold text-brand-neon-blue animate-glow">
              ONE<span className="text-white">CONNECTION</span>
            </h1>
            <p className="mt-4 text-gray-300 text-lg">
              Conectando Talentos e Empresas através de IA.
            </p>
        </div>

        <button
          onClick={() => onNavigate(Screen.LOGIN)}
          className="w-full px-8 py-4 text-xl font-bold rounded-full bg-brand-intelligent-purple text-white hover:bg-brand-intelligent-purple/80 hover:shadow-[0_0_20px_#7C4DFF] transition-all transform hover:scale-105"
        >
          Iniciar Demonstração Interativa
        </button>

        {/* Instructions for the Presenter (You) */}
        <div className="mt-12 p-4 bg-black/30 border border-dashed border-brand-neon-blue/50 rounded-lg text-left">
          <h3 className="font-bold text-brand-neon-blue flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            Para Apresentar a Investidores
          </h3>
          <p className="text-sm text-gray-300 mt-2">
            Para obter o link de apresentação (sem código), siga estes passos:
          </p>
          <ol className="list-decimal list-inside text-sm mt-2 space-y-1">
            <li>Procure o ícone <strong>"Open in new tab" ↗️</strong> no topo da tela.</li>
            <li>Uma nova aba do navegador será aberta, mostrando apenas o app.</li>
            <li><strong className="text-white">Copie o endereço (URL) dessa nova aba.</strong> Esse é o link para compartilhar.</li>
          </ol>
        </div>

      </div>
    </div>
  );
};

export default InvestorPitchScreen;
