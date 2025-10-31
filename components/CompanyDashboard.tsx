
import React, { useState } from 'react';
import { Screen, Candidate, Job } from '../types';
import { MOCK_CANDIDATES, MOCK_JOBS } from '../constants';
import MapView from './MapView';

interface CompanyDashboardProps {
  onNavigate: (screen: Screen) => void;
  setSelectedCandidate: (candidate: Candidate) => void;
  setSelectedJob: (job: Job) => void;
  userMode: 'candidate' | 'company' | null;
}

const CompanyDashboard: React.FC<CompanyDashboardProps> = ({ onNavigate, setSelectedCandidate, setSelectedJob, userMode }) => {
  const [activeFilter, setActiveFilter] = useState('Novos perfis');
  const filters = ['Perto de você', 'Online agora', 'Novos perfis'];

  const getJobForCandidate = (candidate: Candidate) => {
    return MOCK_JOBS.find(j => j.id === (candidate.id % MOCK_JOBS.length) + 1) || MOCK_JOBS[0];
  };

  const handleCandidateClick = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setSelectedJob(getJobForCandidate(candidate));
    onNavigate(Screen.MATCH_DETAIL);
  };
  
  const isCandidate = userMode === 'candidate';

  return (
    <div className="w-full h-full text-white pt-24 flex flex-col">
        <div className="flex items-center gap-2 px-4 pb-4 pt-4">
            {filters.map(filter => (
                <button 
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 text-sm font-bold rounded-full transition-colors ${activeFilter === filter ? (isCandidate ? 'bg-brand-positive-green text-black' : 'bg-white text-black') : 'bg-white/10'}`}
                >
                    {filter}
                </button>
            ))}
        </div>
        <div className="flex-grow overflow-y-auto px-4 pb-4 no-scrollbar">
            {activeFilter === 'Perto de você' ? (
                 <MapView 
                    items={MOCK_CANDIDATES} 
                    onMarkerClick={(item) => handleCandidateClick(item as Candidate)}
                    userMode={userMode}
                 />
            ) : (
                <div className="grid grid-cols-2 gap-4">
                    {MOCK_CANDIDATES.map((candidate) => (
                        <div 
                            key={candidate.id} 
                            className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
                            onClick={() => handleCandidateClick(candidate)}
                        >
                            <img src={candidate.imageUrl} alt={candidate.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-3 text-white">
                                <p className="font-bold">{candidate.name}</p>
                                <div className="flex items-center gap-1 mt-1 text-brand-intelligent-purple">
                                     <svg className="w-5 h-5" fill="currentColor"><use href="#icon-heart"></use></svg>
                                     <span className="font-bold text-sm text-white">{getJobForCandidate(candidate).compatibility}%</span>
                                 </div>
                            </div>
                        </div>
                    ))}
                     {[...MOCK_CANDIDATES].reverse().map((candidate) => (
                        <div 
                            key={candidate.id + 10} 
                            className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
                            onClick={() => handleCandidateClick(candidate)}
                        >
                            <img src={candidate.imageUrl} alt={candidate.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-3 text-white">
                                <p className="font-bold">{candidate.name}</p>
                                 <div className="flex items-center gap-1 mt-1 text-brand-intelligent-purple">
                                     <svg className="w-5 h-5" fill="currentColor"><use href="#icon-heart"></use></svg>
                                     <span className="font-bold text-sm text-white">{getJobForCandidate(candidate).compatibility}%</span>
                                 </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    </div>
  );
};

export default CompanyDashboard;