import React, { useState, useEffect } from 'react';
import { ArrowRight, BarChart2, Loader2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const FeatureSelector = ({ data, onTrainComplete, onBack }) => {
    const { columns, target_candidate, feature_importance } = data;
    const [selectedFeatures, setSelectedFeatures] = useState([]);
    const [target, setTarget] = useState(target_candidate || columns[columns.length - 1]);
    const [loading, setLoading] = useState(false);

    // Initialize with top 5 recommended features
    useEffect(() => {
        if (feature_importance && feature_importance.features) {
            setSelectedFeatures(feature_importance.features.slice(0, 10)); // Take top 10 by default
        } else {
            setSelectedFeatures(columns.filter(c => c !== target).slice(0, 10));
        }
    }, [data, target]);

    const toggleFeature = (feature) => {
        if (selectedFeatures.includes(feature)) {
            setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
        } else {
            setSelectedFeatures([...selectedFeatures, feature]);
        }
    };

    const handleTrain = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8000/api/train', {
                selected_features: selectedFeatures,
                target_column: target
            });
            if (response.data.error) {
                alert(`Error: ${response.data.error}`);
                return;
            }
            onTrainComplete(response.data);
        } catch (err) {
            console.error(err);
            alert("Training failed");
        } finally {
            setLoading(false);
        }
    };

    // Helper to get score percentage relative to max
    const getScoreWidth = (feature) => {
        if (!feature_importance) return 0;
        const idx = feature_importance.features.indexOf(feature);
        if (idx === -1) return 0;
        const score = feature_importance.scores[idx];
        const maxScore = feature_importance.scores[0];
        return (score / maxScore) * 100;
    };

    return (
        <div className="flex gap-6 h-[600px]">
            {/* Sidebar: Target & Stats */}
            <div className="w-1/3 glass-panel p-6 flex flex-col gap-6">
                <div>
                    <h3 className="text-slate-400 uppercase text-xs font-bold tracking-wider mb-2">Target Variable</h3>
                    <select
                        value={target}
                        onChange={(e) => setTarget(e.target.value)}
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        {columns.map(col => (
                            <option key={col} value={col}>{col}</option>
                        ))}
                    </select>
                </div>

                <div className="flex-1 overflow-y-auto pr-2">
                    <h3 className="text-slate-400 uppercase text-xs font-bold tracking-wider mb-4">Selection Summary</h3>
                    <div className="text-4xl font-bold text-white mb-1">{selectedFeatures.length}</div>
                    <p className="text-slate-400 text-sm mb-6">features selected</p>
                </div>

                <div className="flex gap-4">
                    <button onClick={onBack} className="btn-secondary flex-1 flex items-center justify-center gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                        onClick={handleTrain}
                        disabled={selectedFeatures.length === 0 || loading}
                        className="btn-primary flex-[2] flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <BarChart2 className="w-4 h-4" />}
                        Train Model
                    </button>
                </div>
            </div>

            {/* Main: Feature List */}
            <div className="flex-1 glass-panel p-6 overflow-hidden flex flex-col">
                <h3 className="text-xl font-semibold mb-4">Select Features</h3>
                <p className="text-slate-400 text-sm mb-6">Features are ranked by importance using Random Forest analysis.</p>

                <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                    {feature_importance ? (
                        // Show sorted by importance
                        feature_importance.features.map((feature, idx) => (
                            <div
                                key={feature}
                                onClick={() => toggleFeature(feature)}
                                className={`group relative p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-4 ${selectedFeatures.includes(feature)
                                    ? 'bg-blue-500/10 border-blue-500/50'
                                    : 'bg-slate-700/30 border-slate-700 hover:bg-slate-700/50'
                                    }`}
                            >
                                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedFeatures.includes(feature) ? 'bg-blue-500 border-blue-500' : 'border-slate-500'
                                    }`}>
                                    {selectedFeatures.includes(feature) && <div className="w-2 h-2 bg-white rounded-full" />}
                                </div>

                                <div className="flex-1 z-10">
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium">{feature}</span>
                                        <span className="text-xs text-slate-400">{(feature_importance.scores[idx] * 100).toFixed(1)}% imp</span>
                                    </div>
                                    {/* Progress Bar */}
                                    <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                                            style={{ width: `${getScoreWidth(feature)}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        // Fallback plain list if no importance data
                        columns.filter(c => c !== target).map(feature => (
                            <div
                                key={feature}
                                onClick={() => toggleFeature(feature)}
                                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-4 ${selectedFeatures.includes(feature)
                                    ? 'bg-blue-500/10 border-blue-500/50'
                                    : 'bg-slate-700/30 border-slate-700'
                                    }`}
                            >
                                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedFeatures.includes(feature) ? 'bg-blue-500 border-blue-500' : 'border-slate-500'
                                    }`}>
                                    {selectedFeatures.includes(feature) && <div className="w-2 h-2 bg-white rounded-full" />}
                                </div>
                                <span>{feature}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default FeatureSelector;
