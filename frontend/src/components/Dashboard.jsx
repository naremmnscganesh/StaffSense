import React from 'react';
import { RefreshCw, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as ReTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const Dashboard = ({ results, onRestart }) => {
    const { accuracy, confusion_matrix, classification_report } = results;

    // Transform Confusion Matrix for Visualization
    // CM is usually 2x2: [[TN, FP], [FN, TP]]
    const cmData = [
        { name: 'True Negative', value: confusion_matrix[0][0], color: '#3b82f6' }, // Blue
        { name: 'False Positive', value: confusion_matrix[0][1], color: '#ef4444' }, // Red
        { name: 'False Negative', value: confusion_matrix[1][0], color: '#f59e0b' }, // Amber
        { name: 'True Positive', value: confusion_matrix[1][1], color: '#10b981' }, // Green
    ];

    const accuracyPercent = (accuracy * 100).toFixed(1);

    return (
        <div className="flex flex-col gap-6">

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel p-6 flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors" />
                    <h3 className="text-slate-400 uppercase text-xs font-bold tracking-wider mb-2 relative z-10">Model Accuracy</h3>
                    <div className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-blue-200 relative z-10">
                        {accuracyPercent}%
                    </div>
                </div>

                <div className="glass-panel p-6 flex flex-col relative overflow-hidden col-span-2">
                    <h3 className="text-slate-400 uppercase text-xs font-bold tracking-wider mb-4">Classification Report</h3>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-slate-700/30 rounded-lg p-3">
                            <div className="text-2xl font-bold text-blue-400">{(classification_report['weighted avg']['precision'] * 100).toFixed(0)}%</div>
                            <div className="text-xs text-slate-400">Precision</div>
                        </div>
                        <div className="bg-slate-700/30 rounded-lg p-3">
                            <div className="text-2xl font-bold text-purple-400">{(classification_report['weighted avg']['recall'] * 100).toFixed(0)}%</div>
                            <div className="text-xs text-slate-400">Recall</div>
                        </div>
                        <div className="bg-slate-700/30 rounded-lg p-3">
                            <div className="text-2xl font-bold text-cyan-400">{(classification_report['weighted avg']['f1-score'] * 100).toFixed(0)}%</div>
                            <div className="text-xs text-slate-400">F1 Score</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Area */}
            <div className="flex gap-6 h-[400px]">
                {/* Confusion Matrix Chart */}
                <div className="w-1/2 glass-panel p-6 flex flex-col">
                    <h3 className="text-lg font-semibold mb-4">Confusion Matrix Distribution</h3>
                    <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={cmData} layout="vertical" margin={{ left: 20 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <ReTooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                    {cmData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Detailed Matrix Table */}
                <div className="w-1/2 glass-panel p-6 flex flex-col items-center justify-center">
                    <h3 className="text-lg font-semibold mb-6">Confusion Matrix</h3>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col items-center p-6 bg-slate-700/30 rounded-xl border border-slate-600/50">
                            <span className="text-sm text-slate-400 mb-1">True Negative</span>
                            <span className="text-3xl font-bold text-blue-400">{confusion_matrix[0][0]}</span>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-slate-700/30 rounded-xl border border-slate-600/50">
                            <span className="text-sm text-slate-400 mb-1">False Positive</span>
                            <span className="text-3xl font-bold text-red-400">{confusion_matrix[0][1]}</span>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-slate-700/30 rounded-xl border border-slate-600/50">
                            <span className="text-sm text-slate-400 mb-1">False Negative</span>
                            <span className="text-3xl font-bold text-amber-400">{confusion_matrix[1][0]}</span>
                        </div>
                        <div className="flex flex-col items-center p-6 bg-slate-700/30 rounded-xl border border-slate-600/50">
                            <span className="text-sm text-slate-400 mb-1">True Positive</span>
                            <span className="text-3xl font-bold text-green-400">{confusion_matrix[1][1]}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center mt-4">
                <button onClick={onRestart} className="btn-secondary flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" /> Start Over
                </button>
            </div>

        </div>
    );
};

export default Dashboard;
