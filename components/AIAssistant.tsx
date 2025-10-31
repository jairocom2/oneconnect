
import React, { useState } from 'react';
import { getGroundedAnswer } from '../services/geminiService';
import Loader from './Loader';

const AIAssistant: React.FC = () => {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ text: string; sources: any[] } | null>(null);

    const handleSearch = async () => {
        if (!query.trim()) return;
        setIsLoading(true);
        setResult(null);
        const response = await getGroundedAnswer(query);
        setResult(response);
        setIsLoading(false);
    };

    return (
        <div>
            <h3 className="text-xl font-display mb-4">Assistente IA</h3>
            <p className="text-sm text-gray-300 mb-4">Pergunte sobre as últimas notícias de uma empresa ou tecnologia.</p>
            <div className="flex flex-col gap-2">
                <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ex: Últimas notícias sobre a InovaTech"
                    className="w-full bg-black/20 border border-white/30 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-neon-blue"
                    rows={3}
                />
                <button
                    onClick={handleSearch}
                    disabled={isLoading}
                    className="w-full px-4 py-2 text-sm font-bold rounded-full bg-brand-neon-blue/80 text-brand-deep-blue hover:bg-brand-neon-blue disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    {isLoading ? <span className="flex items-center justify-center"><Loader size="sm" /> Buscando...</span> : 'Buscar com IA'}
                </button>
            </div>
            {result && (
                <div className="mt-4 text-sm bg-black/20 p-3 rounded-lg border border-white/20">
                    <p>{result.text}</p>
                    {result.sources.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-white/20">
                            <h4 className="font-bold mb-1">Fontes:</h4>
                            <ul className="list-disc list-inside text-xs">
                                {result.sources.map((source, index) => source.web && (
                                    <li key={index}>
                                        <a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="text-brand-neon-blue hover:underline">
                                            {source.web.title || source.web.uri}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AIAssistant;
