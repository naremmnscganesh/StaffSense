import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Loader2, ArrowLeft, Send } from 'lucide-react';
import axios from 'axios';

const PredictionForm = ({ metadata, onBack }) => {
    const [formData, setFormData] = useState({});
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    // Initialize form data
    useState(() => {
        const initial = {};
        if (metadata) {
            Object.keys(metadata).forEach(key => {
                initial[key] = metadata[key].type === 'categorical' ? (metadata[key].options && metadata[key].options[0]) || '' : '';
            });
        }
        setFormData(initial);
    }, [metadata]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePredict = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        try {
            const response = await axios.post('http://localhost:8000/api/predict', formData);
            // Wait a bit for effect
            setTimeout(() => {
                setResult(response.data);
                setLoading(false);
            }, 800);
        } catch (err) {
            console.error(err);
            setLoading(false);
            alert("Prediction failed");
        }
    };

    return (
        <div className="flex gap-6 min-h-[500px]">
            {/* Form Side */}
            <div className="w-1/2 glass-panel p-8 flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                    <button onClick={onBack} className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                        <ArrowLeft className="w-5 h-5 text-slate-400" />
                    </button>
                    <h2 className="text-xl font-semibold">Employee Details</h2>
                </div>

                <form onSubmit={handlePredict} className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
                    {metadata && Object.entries(metadata).map(([feature, meta]) => (
                        <div key={feature} className="space-y-1">
                            <label className="text-sm font-medium text-slate-400">{feature}</label>
                            {meta.type === 'categorical' ? (
                                <select
                                    name={feature}
                                    value={formData[feature] || ''}
                                    onChange={handleChange}
                                    className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white focus:outline-none focus:border-blue-500"
                                >
                                    {meta.options && meta.options.map(opt => (
                                        <option key={opt} value={opt}>{opt}</option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    type="number"
                                    name={feature}
                                    value={formData[feature] || ''}
                                    onChange={handleChange}
                                    step="any"
                                    required
                                    className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white focus:outline-none focus:border-blue-500"
                                />
                            )}
                        </div>
                    ))}
                </form>

                <div className="mt-6 pt-4 border-t border-slate-700">
                    <button
                        onClick={handlePredict}
                        disabled={loading}
                        className="btn-primary w-full flex justify-center items-center gap-2"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                        Predict Attrition
                    </button>
                </div>
            </div>

            {/* Result Side */}
            <div className="w-1/2 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {!result ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center text-slate-500"
                        >
                            <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-dashed border-slate-700 mx-auto flex items-center justify-center mb-4">
                                <Loader2 className="w-10 h-10 animate-pulse" />
                            </div>
                            <p>Enter details and click Predict<br />to see the analysis.</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="result"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={`glass-panel p-10 text-center w-full max-w-sm border-2 ${result.prediction === 'Yes'
                                    ? 'border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.25)]'
                                    : 'border-green-500 shadow-[0_0_50px_rgba(34,197,94,0.25)]'
                                }`}
                        >
                            <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6 text-white ${result.prediction === 'Yes' ? 'bg-red-500' : 'bg-green-500'
                                }`}>
                                {result.prediction === 'Yes' ? <X className="w-10 h-10" /> : <Check className="w-10 h-10" />}
                            </div>

                            <h3 className="text-sm uppercase tracking-widest text-slate-400 font-bold mb-2">Conclusion</h3>
                            <h2 className={`text-4xl font-extrabold mb-4 ${result.prediction === 'Yes' ? 'text-red-400' : 'text-green-400'
                                }`}>
                                {result.prediction === 'Yes' ? 'Employee Leaves' : 'Employee Stays'}
                            </h2>

                            <div className="inline-block bg-slate-900/50 rounded-lg px-4 py-2 text-sm text-slate-300">
                                Confidence: <span className="text-white font-bold">{(result.probability * 100).toFixed(1)}%</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default PredictionForm;
