
export enum Screen {
  LOGIN,
  CANDIDATE_DASHBOARD,
  COMPANY_DASHBOARD,
  MATCH_DETAIL,
  PROFILE_DETAIL, // Added new screen for viewing candidate/job details
  CHAT,
  INTELLIGENCE_DASHBOARD,
  MATCHES,
  PROFILE,
}

export interface Candidate {
  id: number;
  name: string;
  imageUrl: string;
  experience: string;
  profileSummary: string;
  about?: string; // Optional detailed about section
  vacProfile: { visual: number; auditory: number; kinesthetic: number };
  skills: {
    hard: number;
    soft: number;
    culture: number;
    seniority: number;
  };
  location?: { lat: number; lng: number };
}

export interface Job {
  id: number;
  title: string;
  company: string;
  companyLogoUrl: string;
  compatibility: number;
  description?: string; // Optional detailed job description
  responsibilities?: string[];
  requirements?: string[];
  location?: { lat: number; lng: number };
}

export interface ChatMessage {
  sender: 'user' | 'ai' | 'system';
  text: string;
}

export type Match = {
  candidate: Candidate;
  job: Job;
};