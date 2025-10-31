
import React from 'react';
import { Candidate, Job } from '../types';

interface ProfileDetailScreenProps {
  onBack: () => void;
  candidate: Candidate | null;
  job: Job | null;
  userMode: 'candidate' | 'company' | null;
}

const ProfileDetailScreen: React.FC<ProfileDetailScreenProps> = ({ onBack, candidate, job, userMode }) => {
  if (!candidate || !job) {
    return <div className="p-4 text-white">Carregando perfil...</div>;
  }

  const isCompanyViewing = userMode === 'company';
  
  const headerBgClass = userMode === 'candidate'
        ? 'bg-brand-dark-green'
        : 'bg-[#1e104b]';

  const screenTitle = isCompanyViewing ? "Perfil do Candidato" : "Detalhes da Vaga";

  const renderCandidateProfile = () => (
    <>
      <div className="relative h-48 flex-shrink-0">
        <img src={candidate.imageUrl} alt={candidate.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep-blue via-brand-deep-blue/50 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <h1 className="text-3xl font-bold">{candidate.name}</h1>
          <p className="text-lg">{candidate.experience}</p>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <h2 className="font-bold text-xl text-brand-neon-blue mb-2">Sobre</h2>
          <p className="text-gray-300 text-sm">{candidate.about || 'Nenhuma descrição disponível.'}</p>
        </div>
        <div>
          <h2 className="font-bold text-xl text-brand-neon-blue mb-3">Competências</h2>
          <div className="space-y-3 text-sm">
            <SkillBar label="Hard Skills" value={candidate.skills.hard} colorClass="bg-brand-intelligent-purple" />
            <SkillBar label="Soft Skills" value={candidate.skills.soft} colorClass="bg-brand-neon-blue" />
            <SkillBar label="Alinhamento Cultural" value={candidate.skills.culture} colorClass="bg-brand-positive-green" />
          </div>
        </div>
      </div>
    </>
  );
  
  const renderJobProfile = () => (
     <>
      <div className="relative h-48 bg-brand-deep-blue/50 flex items-center justify-center p-4 flex-shrink-0">
         <img src={job.companyLogoUrl} alt={job.company} className="w-24 h-24" />
        <div className="absolute bottom-4 left-4 text-white">
          <h1 className="text-3xl font-bold">{job.title}</h1>
          <p className="text-lg">{job.company}</p>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <h2 className="font-bold text-xl text-brand-neon-blue mb-2">Descrição da Vaga</h2>
          <p className="text-gray-300 text-sm">{job.description || 'Nenhuma descrição disponível.'}</p>
        </div>
        {job.responsibilities && (
          <div>
            <h2 className="font-bold text-xl text-brand-neon-blue mb-2">Responsabilidades</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm">
              {job.responsibilities.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        )}
        {job.requirements && (
           <div>
            <h2 className="font-bold text-xl text-brand-neon-blue mb-2">Requisitos</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm">
              {job.requirements.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div className="w-full h-full text-white animate-pop-in flex flex-col">
       <header className={`p-4 pt-6 flex items-center sticky top-0 ${headerBgClass} backdrop-blur-sm z-10 border-b border-white/20 shadow-lg flex-shrink-0`}>
            <button onClick={onBack} className="w-10 h-10 rounded-full flex items-center justify-center -ml-2">
                <svg className="w-6 h-6"><use href="#icon-back"></use></svg>
            </button>
            <h1 className="text-xl font-display font-bold text-center flex-grow pr-8">{screenTitle}</h1>
       </header>
       
       <div className="flex-grow overflow-y-auto no-scrollbar">
         {isCompanyViewing ? renderCandidateProfile() : renderJobProfile()}
       </div>
    </div>
  );
};

const SkillBar: React.FC<{label: string; value: number; colorClass: string}> = ({label, value, colorClass}) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <p>{label}</p>
            <p className="font-bold">{value}%</p>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
            <div className={`${colorClass} h-2 rounded-full`} style={{ width: `${value}%` }}></div>
        </div>
    </div>
);


export default ProfileDetailScreen;