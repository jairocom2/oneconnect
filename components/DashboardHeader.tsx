
import React from 'react';
import { MOCK_COMPANY_USER, MOCK_CANDIDATE_USER } from '../constants';

interface DashboardHeaderProps {
  onLogout: () => void;
  userMode: 'candidate' | 'company' | null;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onLogout, userMode }) => {
    const isCandidate = userMode === 'candidate';
    
    const headerBgClass = isCandidate
        ? 'from-brand-dark-green via-brand-dark-green/90 to-transparent'
        : 'from-[#1e104b] via-[#1e104b]/90 to-transparent';

    const userImage = isCandidate ? MOCK_CANDIDATE_USER.imageUrl : MOCK_COMPANY_USER.imageUrl;

    return (
        <header className={`absolute top-0 left-0 right-0 p-4 pt-6 flex flex-col gap-4 z-20 text-white bg-gradient-to-b ${headerBgClass} backdrop-blur-sm`}>
            <div className="flex justify-between items-center">
                 <div className="flex items-center gap-3">
                    <button onClick={onLogout} title="Logout">
                        <div className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border-2 border-white/50 overflow-hidden ${isCandidate ? '' : 'p-1.5'}`}>
                             <img src={userImage} alt="User Avatar" className={`w-full h-full ${isCandidate ? 'object-cover' : ''}`} />
                        </div>
                    </button>
                    <h1 className="text-2xl font-display font-bold">Descobrir</h1>
                </div>
                <div className="flex items-center gap-2">
                    <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <svg className="w-6 h-6"><use href="#icon-notification"></use></svg>
                    </button>
                     <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <svg className="w-6 h-6"><use href="#icon-chat"></use></svg>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;