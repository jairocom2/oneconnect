
import React, { useState, useRef } from 'react';
import { Screen, Candidate, Job, Match } from './types';
import { MOCK_CANDIDATES, MOCK_JOBS } from './constants';
import LoginScreen from './components/LoginScreen';
import CandidateDashboard from './components/CandidateDashboard';
import CompanyDashboard from './components/CompanyDashboard';
import DashboardHeader from './components/DashboardHeader';
import BottomNavBar from './components/BottomNavBar';
import MatchDetailScreen from './components/MatchDetailScreen';
import ProfileDetailScreen from './components/ProfileDetailScreen';
import ChatScreen from './components/ChatScreen';
import IntelligenceDashboard from './components/IntelligenceDashboard';
import ProfileScreen from './components/ProfileScreen';
import MatchesScreen from './components/MatchesScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>(Screen.LOGIN);
  const screenHistory = useRef<Screen[]>([]);
  
  const [userMode, setUserMode] = useState<'candidate' | 'company' | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(MOCK_CANDIDATES[0]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(MOCK_JOBS[0]);
  const [savedMatches, setSavedMatches] = useState<Match[]>([]);
  
  const showNavElements = screen !== Screen.LOGIN;
  
  const handleNavigate = (targetScreen: Screen) => {
    if (targetScreen !== screen) {
      screenHistory.current.push(screen);
      setScreen(targetScreen);
    }
  };

  const handleGoBack = () => {
    const lastScreen = screenHistory.current.pop();
    if (lastScreen !== undefined) {
      setScreen(lastScreen);
    }
  };


  const handleLogout = () => {
      setUserMode(null);
      setSavedMatches([]);
      screenHistory.current = [];
      setScreen(Screen.LOGIN);
  }

  const handleSaveMatch = (candidate: Candidate, job: Job) => {
    const newMatch = { candidate, job };
    // Prevent duplicates
    if (!savedMatches.some(m => m.candidate.id === candidate.id && m.job.id === job.id)) {
      setSavedMatches(prevMatches => [...prevMatches, newMatch]);
    }
  };
  
  const backgroundClass = userMode === 'candidate' 
    ? 'from-brand-deep-blue to-brand-dark-green' 
    : 'from-brand-deep-blue to-[#1e104b]';

  const renderScreen = () => {
    switch (screen) {
      case Screen.LOGIN:
        return <LoginScreen onNavigate={handleNavigate} setUserMode={setUserMode} />;
      case Screen.CANDIDATE_DASHBOARD:
        return <CandidateDashboard userMode={userMode} onNavigate={handleNavigate} setSelectedCandidate={setSelectedCandidate} setSelectedJob={setSelectedJob} />;
      case Screen.COMPANY_DASHBOARD:
        return <CompanyDashboard onNavigate={handleNavigate} setSelectedCandidate={setSelectedCandidate} setSelectedJob={setSelectedJob}/>;
      case Screen.MATCH_DETAIL:
        return <MatchDetailScreen userMode={userMode} onNavigate={handleNavigate} candidate={selectedCandidate} job={selectedJob} savedMatches={savedMatches} onSaveMatch={handleSaveMatch} />
      case Screen.PROFILE_DETAIL:
        return <ProfileDetailScreen onBack={handleGoBack} userMode={userMode} candidate={selectedCandidate} job={selectedJob} />;
      case Screen.CHAT:
        return <ChatScreen candidate={selectedCandidate} job={selectedJob} />;
      case Screen.INTELLIGENCE_DASHBOARD:
        return <IntelligenceDashboard />;
      case Screen.MATCHES:
        return <MatchesScreen userMode={userMode} onNavigate={handleNavigate} setSelectedCandidate={setSelectedCandidate} setSelectedJob={setSelectedJob} savedMatches={savedMatches} />;
       case Screen.PROFILE:
        return <ProfileScreen userMode={userMode} onNavigate={handleNavigate} />;
      default:
        return <LoginScreen onNavigate={handleNavigate} setUserMode={setUserMode} />;
    }
  };

  return (
    <main className={`h-[100dvh] w-full max-w-md mx-auto bg-gradient-to-br ${backgroundClass} font-sans overflow-hidden relative flex flex-col shadow-2xl shadow-black`}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-5"></div>
        {showNavElements && <DashboardHeader onLogout={handleLogout} userMode={userMode} />}
        
        <div className="flex-grow relative overflow-hidden">
          {renderScreen()}
        </div>
        
        {showNavElements && <BottomNavBar currentScreen={screen} onNavigate={handleNavigate} userMode={userMode} setUserMode={setUserMode} />}
    </main>
  );
};

export default App;