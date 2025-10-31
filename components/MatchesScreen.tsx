
import React from 'react';
import { Screen, Candidate, Job, Match } from '../types';

interface MatchesScreenProps {
  onNavigate: (screen: Screen) => void;
  setSelectedCandidate: (candidate: Candidate) => void;
  setSelectedJob: (job: Job) => void;
  userMode: 'candidate' | 'company' | null;
  savedMatches: Match[];
}

const MatchesScreen: React.FC<MatchesScreenProps> = ({ onNavigate, setSelectedCandidate, setSelectedJob, userMode, savedMatches }) => {

    const handleMatchClick = (candidate: Candidate, job: Job) => {
        setSelectedCandidate(candidate);
        setSelectedJob(job);
        onNavigate(Screen.MATCH_DETAIL);
    };

    const isCompany = userMode === 'company';

    if (savedMatches.length === 0) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center text-white p-8 text-center">
                <svg className="w-24 h-24 text-gray-500 mb-4"><use href="#icon-heart"></use></svg>
                <h2 className="text-2xl font-display font-bold">Nenhum Match Salvo</h2>
                <p className="text-gray-400 mt-2">
                    Quando você encontrar {isCompany ? 'um candidato' : 'uma vaga'} que goste, clique em "Match" para salvar aqui e poder rever depois.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full h-full text-white p-4 pt-24 overflow-y-auto no-scrollbar">
            <h2 className="text-2xl font-display mb-4 text-center font-bold">Seus Matches</h2>
            <div className="grid grid-cols-2 gap-4 pb-4">
                {savedMatches.map(({ candidate, job }) => (
                     <div 
                        key={`${candidate.id}-${job.id}`} 
                        className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
                        onClick={() => handleMatchClick(candidate, job)}
                    >
                        <img 
                            src={isCompany ? candidate.imageUrl : job.companyLogoUrl} 
                            alt={isCompany ? candidate.name : job.company} 
                            className={`w-full h-full ${isCompany ? 'object-cover' : 'object-contain p-8'} transition-transform duration-300 group-hover:scale-110 ${isCompany ? '' : (userMode === 'candidate' ? 'bg-brand-positive-green/20' : 'bg-brand-intelligent-purple/30')}`} 
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent ${userMode === 'candidate' ? 'via-brand-dark-green/30' : 'via-[#1e104b]/30'}`}></div>
                        <div className="absolute bottom-0 left-0 p-3 text-white">
                            <p className="font-bold">{isCompany ? candidate.name : job.title}</p>
                            <p className="text-xs text-gray-300">{isCompany ? job.title : job.company}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MatchesScreen;