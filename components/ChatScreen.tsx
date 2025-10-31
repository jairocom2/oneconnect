
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Candidate, Job } from '../types';
import { getChatSession } from '../services/geminiService';
import Loader from './Loader';

interface ChatScreenProps {
  candidate: Candidate | null;
  job: Job | null;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ candidate, job }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'system', text: `Iniciando chat com ${candidate?.name || 'Candidato'} para a vaga de ${job?.title || 'Vaga'}.` },
    { sender: 'ai', text: `Olá! Agradeço pelo interesse. Estou à disposição para conversarmos.`}
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatContainerRef.current?.scrollTo({ top: chatContainerRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chat = getChatSession();
      const response = await chat.sendMessage({ message: input });
      const aiMessage: ChatMessage = { sender: 'ai', text: response.text };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending chat message:", error);
      const errorMessage: ChatMessage = { sender: 'system', text: "Ocorreu um erro. Tente novamente." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-center items-center text-white p-4 pt-24">
      <div className="w-full max-w-2xl h-[85%] flex flex-col bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg">
        <div className="p-4 border-b border-white/20 flex items-center justify-center gap-3">
          {candidate && <img src={candidate.imageUrl} alt={candidate.name} className="w-10 h-10 rounded-full object-cover" />}
          <h2 className="text-xl font-bold text-center">Chat com {candidate?.name || 'Candidato'}</h2>
        </div>
        <div ref={chatContainerRef} className="flex-grow p-4 overflow-y-auto space-y-4 flex flex-col justify-end no-scrollbar">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && candidate && (
                <img src={candidate.imageUrl} alt="AI Avatar" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
              )}
               {msg.sender === 'ai' && !candidate && (
                 <div className="w-8 h-8 rounded-full bg-brand-intelligent-purple flex items-center justify-center text-sm font-bold flex-shrink-0">A</div>
              )}
              <div 
                className={`max-w-xs md:max-w-md p-3 rounded-2xl ${
                  msg.sender === 'user' ? 'bg-brand-neon-blue text-brand-deep-blue rounded-br-none' : 
                  msg.sender === 'ai' ? 'bg-gray-700 text-white rounded-bl-none' : 'bg-transparent text-gray-400 text-center w-full text-xs'
                }`}
              >
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2 justify-start">
               {candidate ? (
                <img src={candidate.imageUrl} alt="AI Avatar" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-brand-intelligent-purple flex items-center justify-center text-sm font-bold flex-shrink-0">A</div>
              )}
                <div className="p-3 rounded-2xl rounded-bl-none bg-gray-700">
                    <Loader size="sm" />
                </div>
            </div>
          )}
        </div>
        <div className="p-4 border-t border-white/20">
            <div className="flex gap-2">
                <input 
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Digite sua mensagem..."
                    className="flex-grow bg-black/20 border border-white/30 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-neon-blue"
                />
                <button onClick={handleSend} disabled={isLoading} className="bg-brand-neon-blue text-brand-deep-blue rounded-full w-10 h-10 flex items-center justify-center font-bold text-2xl hover:bg-white transition-colors disabled:opacity-50">
                    ›
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;