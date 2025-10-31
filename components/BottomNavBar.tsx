
import React from 'react';
import { Screen } from '../types';

interface BottomNavBarProps {
    currentScreen: Screen;
    onNavigate: (screen: Screen) => void;
    userMode: 'candidate' | 'company' | null;
    setUserMode: (mode: 'candidate' | 'company') => void;
}

const NavItem: React.FC<{
    iconId: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
    userMode: 'candidate' | 'company' | null;
}> = ({ iconId, label, isActive, onClick, userMode }) => {
    
    const activeColor = userMode === 'candidate' ? 'text-brand-positive-green' : 'text-brand-neon-blue';
    const activeDotColor = userMode === 'candidate' ? 'bg-brand-positive-green' : 'bg-brand-neon-blue';

    return (
        <button onClick={onClick} className={`flex flex-col items-center gap-1 w-16 transition-all duration-200 transform hover:scale-110 ${isActive ? activeColor : 'text-gray-400 hover:text-white'}`}>
            <div className={`relative w-7 h-7 flex items-center justify-center`}>
                <svg className="w-full h-full">
                    <use href={`#${iconId}`}></use>
                </svg>
                {isActive && <div className={`absolute -bottom-1 w-1.5 h-1.5 ${activeDotColor} rounded-full`}></div>}
            </div>
            <span className="text-xs font-bold">{label}</span>
        </button>
    );
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentScreen, onNavigate, userMode, setUserMode }) => {
    
    const handleHomeClick = () => {
        const homeScreen = userMode === 'candidate' ? Screen.CANDIDATE_DASHBOARD : Screen.COMPANY_DASHBOARD;
        onNavigate(homeScreen);
    };

    const handleCompanyClick = () => {
        setUserMode('company');
        onNavigate(Screen.COMPANY_DASHBOARD);
    };

    const handleCandidateClick = () => {
        setUserMode('candidate');
        onNavigate(Screen.CANDIDATE_DASHBOARD);
    };

    return (
        <footer className={`w-full bg-black/50 backdrop-blur-xl border-t px-1 py-2 flex justify-around items-center z-20 ${userMode === 'candidate' ? 'border-brand-positive-green/20' : 'border-brand-intelligent-purple/20'}`}>
            <NavItem 
                iconId="icon-home"
                label="Home"
                isActive={currentScreen === Screen.COMPANY_DASHBOARD || currentScreen === Screen.CANDIDATE_DASHBOARD}
                onClick={handleHomeClick}
                userMode={userMode}
            />
             <NavItem 
                iconId="icon-company"
                label="Empresa"
                isActive={userMode === 'company' && (currentScreen === Screen.COMPANY_DASHBOARD || currentScreen === Screen.CANDIDATE_DASHBOARD)}
                onClick={handleCompanyClick}
                userMode={userMode}
            />
            <NavItem 
                iconId="icon-heart"
                label="Matches"
                isActive={currentScreen === Screen.MATCHES}
                onClick={() => onNavigate(Screen.MATCHES)}
                userMode={userMode}
            />
             <NavItem 
                iconId="icon-candidate"
                label="Candidato"
                isActive={userMode === 'candidate' && (currentScreen === Screen.COMPANY_DASHBOARD || currentScreen === Screen.CANDIDATE_DASHBOARD)}
                onClick={handleCandidateClick}
                userMode={userMode}
            />
            <NavItem 
                iconId="icon-profile"
                label="Perfil"
                isActive={currentScreen === Screen.PROFILE}
                onClick={() => onNavigate(Screen.PROFILE)}
                userMode={userMode}
            />
        </footer>
    );
};

export default BottomNavBar;