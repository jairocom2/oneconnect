
import React from 'react';
import { Screen } from '../types';
import { MOCK_CANDIDATE_USER, MOCK_COMPANY_USER } from '../constants';

interface ProfileScreenProps {
    userMode: 'candidate' | 'company' | null;
    onNavigate: (screen: Screen) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ userMode, onNavigate }) => {
    const isCandidate = userMode === 'candidate';
    const user = isCandidate ? MOCK_CANDIDATE_USER : MOCK_COMPANY_USER;

    const handleBack = () => {
        const lastScreen = isCandidate ? Screen.CANDIDATE_DASHBOARD : Screen.COMPANY_DASHBOARD;
        onNavigate(lastScreen);
    };
    
    const backgroundClass = isCandidate
        ? 'from-brand-dark-green via-brand-deep-blue to-brand-deep-blue'
        : 'from-[#1e104b] via-brand-deep-blue to-brand-deep-blue';

    const headerBgClass = isCandidate
        ? 'bg-brand-dark-green/80'
        : 'bg-[#1e104b]/80';
        
    const accentBorder = isCandidate ? 'border-brand-positive-green' : 'border-brand-intelligent-purple';

    return (
        <div className={`w-full h-full text-white overflow-y-auto bg-gradient-to-b ${backgroundClass} no-scrollbar`}>
            {/* Header */}
            <header className={`p-4 pt-6 flex justify-between items-center sticky top-0 ${headerBgClass} backdrop-blur-sm z-10`}>
                <button onClick={handleBack} className="w-10 h-10 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6"><use href="#icon-back"></use></svg>
                </button>
                <h1 className="text-xl font-display font-bold">Perfil</h1>
                <div className="flex items-center gap-2">
                    <button className="w-10 h-10 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-gray-400"><use href="#icon-shield"></use></svg>
                    </button>
                    <button className="w-10 h-10 rounded-full flex items-center justify-center">
                         <svg className="w-6 h-6 text-gray-400"><use href="#icon-settings"></use></svg>
                    </button>
                </div>
            </header>

            {/* Profile Info */}
            <div className="flex flex-col items-center px-4 mt-4">
                 {isCandidate ? (
                    <img src={user.imageUrl} alt={user.name} className={`w-24 h-24 rounded-full object-cover border-4 ${accentBorder}`} />
                 ) : (
                    <div className={`w-24 h-24 rounded-full bg-white/10 flex items-center justify-center border-4 ${accentBorder} p-4`}>
                        <img src={user.imageUrl} alt={user.name} className="w-full h-full" />
                    </div>
                 )}
                <h2 className="text-2xl font-bold mt-3">{user.name}</h2>
                <button className="mt-2 text-sm font-semibold bg-white/10 px-4 py-1.5 rounded-full hover:bg-white/20">
                    Editar Perfil
                </button>
            </div>

            {/* Profile Completion */}
            <div className="mx-4 mt-6 p-4 bg-white/5 rounded-xl">
                <div className="flex justify-between items-center">
                    <p className="text-sm font-bold">Complete seu perfil</p>
                    <span className={`text-sm font-bold ${isCandidate ? 'text-brand-positive-green' : 'text-brand-neon-blue'}`}>50%</span>
                </div>
                <div className="w-full bg-black/30 rounded-full h-1.5 mt-2">
                    <div className={`${isCandidate ? 'bg-brand-positive-green' : 'bg-brand-neon-blue'} h-1.5 rounded-full`} style={{ width: '50%' }}></div>
                </div>
            </div>

            {/* Settings Sections */}
            <div className="mx-4 mt-4 flex flex-col gap-3 pb-4">
                <div className="p-4 bg-white/5 rounded-xl">
                    <h3 className="font-bold text-lg">ONE CONNECTION Free</h3>
                    <p className="text-xs text-gray-400">Funcionalidades básicas para encontrar seu próximo desafio ou talento.</p>
                </div>

                <div className="p-4 bg-white/5 rounded-xl">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <svg className="w-6 h-6 text-yellow-400"><use href="#icon-star"></use></svg>
                            <h3 className="font-bold text-lg">Super Likes</h3>
                        </div>
                        <button className={`w-7 h-7 ${isCandidate ? 'bg-brand-positive-green' : 'bg-brand-intelligent-purple'} rounded-full text-white font-bold text-lg`}>+</button>
                    </div>
                     <p className="text-xs text-gray-400 mt-1">Destaque-se para as vagas ou candidatos mais promissores.</p>
                </div>

                 <div className="p-4 bg-white/5 rounded-xl">
                     <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <svg className="w-6 h-6 text-brand-neon-blue -rotate-45"><use href="#icon-dashboard"></use></svg>
                            <h3 className="font-bold text-lg">Meus Boosts</h3>
                        </div>
                        <button className={`w-7 h-7 ${isCandidate ? 'bg-brand-positive-green' : 'bg-brand-intelligent-purple'} rounded-full text-white font-bold text-lg`}>+</button>
                    </div>
                     <p className="text-xs text-gray-400 mt-1">Aumente a visibilidade do seu perfil por 30 minutos.</p>
                </div>
            </div>
        </div>
    );
};

export default ProfileScreen;