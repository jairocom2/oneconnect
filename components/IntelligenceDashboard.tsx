import React from 'react';
import Loader from './Loader';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, CartesianGrid, XAxis, YAxis, Bar } from 'recharts';


const PIE_DATA = [
    { name: 'Visual', value: 45, fill: '#0AE0FF' },
    { name: 'Auditivo', value: 35, fill: '#7C4DFF' },
    { name: 'Cinestésico', value: 20, fill: '#ffffff' },
];

const BAR_DATA = [
    { name: 'Marketing', compatibilidade: 88 },
    { name: 'Vendas', compatibilidade: 76 },
    { name: 'Design', compatibilidade: 91 },
    { name: 'Engenharia', compatibilidade: 82 },
];

const IntelligenceDashboard: React.FC = () => {
    return (
        <div className="w-full h-full flex flex-col items-center text-white p-4 pt-24 overflow-y-auto no-scrollbar">
            <div className="w-full max-w-6xl">
                <h2 className="text-3xl font-display mb-6 text-center">Painel de Inteligência</h2>
                
                <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                        <p className="text-3xl font-bold text-brand-neon-blue">12</p>
                        <p className="text-gray-300 text-sm">Vagas Ativas</p>
                    </div>
                     <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                        <p className="text-3xl font-bold text-brand-neon-blue">45</p>
                        <p className="text-gray-300 text-sm">Candidatos</p>
                    </div>
                     <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                        <p className="text-3xl font-bold text-brand-neon-blue">24</p>
                        <p className="text-gray-300 text-sm">Matches</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                     <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                        <h3 className="text-lg font-bold mb-2 text-center">Distribuição de Perfis (VAC)</h3>
                         <div className="w-full h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={PIE_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                    {PIE_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}/>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                     <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                        <h3 className="text-lg font-bold mb-2 text-center">Compatibilidade por Área</h3>
                         <div className="w-full h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={BAR_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
                                    <XAxis dataKey="name" tick={{ fill: 'white' }} />
                                    <YAxis tick={{ fill: 'white' }} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} cursor={{fill: 'rgba(10, 224, 255, 0.2)'}} />
                                    <Bar dataKey="compatibilidade" fill="#0AE0FF" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="bg-brand-intelligent-purple/20 backdrop-blur-md rounded-xl p-4 border border-brand-intelligent-purple/50 text-center">
                    <p className="font-bold">🧠 Aprendizado Contínuo</p>
                    <p className="mt-1 text-gray-300 text-sm">O sistema aprende com os matches, tornando cada conexão mais precisa.</p>
                </div>
            </div>
        </div>
    );
};

export default IntelligenceDashboard;