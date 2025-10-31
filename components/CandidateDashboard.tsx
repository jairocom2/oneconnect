
import React, { useState } from 'react';
import { Screen, Job, Candidate } from '../types';
import { MOCK_JOBS, MOCK_CANDIDATES } from '../constants';
import MapView from './MapView';

interface CandidateDashboardProps {
  onNavigate: (screen: Screen) => void;
  setSelectedJob: (job: Job) => void;
  setSelectedCandidate: (candidate: Candidate) => void;
  userMode: 'candidate' | 'company' | null;
}

const CandidateDashboard: React.FC<CandidateDashboardProps> = ({ onNavigate, setSelectedJob, setSelectedCandidate, userMode }) => {
  const [activeFilter, setActiveFilter] = useState('Novos perfis');
  const filters = ['Perto de você', 'Online agora', 'Novos perfis'];

  const handleJobClick = (job: Job) => {
    setSelectedJob(job);
    setSelectedCandidate(MOCK_CANDIDATES[0]); 
    onNavigate(Screen.MATCH_DETAIL);
  };

  const handleViewProfileClick = (e: React.MouseEvent, job: Job) => {
    e.stopPropagation();
    setSelectedJob(job);
    setSelectedCandidate(MOCK_CANDIDATES[0]);
    onNavigate(Screen.PROFILE_DETAIL);
  };

  const isCandidate = userMode === 'candidate';

  const JobCard: React.FC<{ job: Job; onClick: () => void; candidateSkills: Candidate['skills']; userMode: 'candidate' | 'company' | null; onViewProfile: (e: React.MouseEvent) => void; }> = ({ job, onClick, candidateSkills, userMode, onViewProfile }) => {
    const [isTooltipVisible, setIsTooltipVisible] = React.useState(false);
    const matchIconColor = userMode === 'candidate' ? 'text-brand-positive-green' : 'text-brand-intelligent-purple';
    
    return (
    <div 
        className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
        onClick={onClick}
    >
        <div className={`w-full h-full ${userMode === 'candidate' ? 'bg-brand-positive-green/20' : 'bg-brand-intelligent-purple/30'} flex items-center justify-center p-6 transition-transform duration-300 group-hover:scale-105`}>
            <img src={job.companyLogoUrl} alt={`${job.company} logo`} className="w-24 h-24" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-3 text-white z-10 flex flex-col justify-end h-full">
            <div>
                <p className="font-bold text-lg">{job.title}</p>
                <p className="text-sm text-gray-300 mb-2">{job.company}</p>
                
                <div className="space-y-1.5 text-xs mb-2">
                    <div>
                        <div className="flex justify-between items-center">
                            <p>Hard Skills Req.</p>
                            <p className="font-bold">{candidateSkills.hard}%</p>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-1 mt-0.5">
                            <div className={`${userMode === 'candidate' ? 'bg-brand-positive-green' : 'bg-brand-intelligent-purple'} h-1 rounded-full`} style={{ width: `${candidateSkills.hard}%` }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center">
                            <p>Soft Skills Req.</p>
                            <p className="font-bold">{candidateSkills.soft}%</p>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-1 mt-0.5">
                            <div className="bg-brand-neon-blue h-1 rounded-full" style={{ width: `${candidateSkills.soft}%` }}></div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-2">
                     <div 
                        className={`relative flex items-center gap-1 ${matchIconColor}`}
                        onMouseEnter={() => setIsTooltipVisible(true)}
                        onMouseLeave={() => setIsTooltipVisible(false)}
                     >
                         <svg className="w-5 h-5" fill="currentColor"><use href="#icon-heart"></use></svg>
                         <span className="font-bold text-sm">{job.compatibility}%</span>
                         {isTooltipVisible && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-black/80 backdrop-blur-sm text-white text-xs rounded-md p-2 shadow-lg z-20 text-center pointer-events-none animate-pop-in">
                                Calculado com base na sinergia entre suas Hard Skills, Soft Skills e alinhamento cultural.
                                <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-black/80"></div>
                            </div>
                         )}
                     </div>
                     <button onClick={onViewProfile} className="text-xs bg-white/10 px-3 py-1 rounded-full hover:bg-white/20 transition-colors">
                        Ver Detalhes
                     </button>
                </div>
            </div>
        </div>
    </div>
  )};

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
                    items={MOCK_JOBS} 
                    onMarkerClick={(item) => handleJobClick(item as Job)} 
                    userMode={userMode}
                 />
            ) : (
                <div className="grid grid-cols-2 gap-4">
                    {MOCK_JOBS.map((job) => (
                        <JobCard key={job.id} job={job} onClick={() => handleJobClick(job)} candidateSkills={MOCK_CANDIDATES[0].skills} userMode={userMode} onViewProfile={(e) => handleViewProfileClick(e, job)} />
                    ))}
                    {[...MOCK_JOBS].reverse().map((job) => (
                        <JobCard key={job.id + 10} job={job} onClick={() => handleJobClick(job)} candidateSkills={MOCK_CANDIDATES[0].skills} userMode={userMode} onViewProfile={(e) => handleViewProfileClick(e, job)} />
                    ))}
                </div>
            )}
        </div>
    </div>
  );
};

export default CandidateDashboard;