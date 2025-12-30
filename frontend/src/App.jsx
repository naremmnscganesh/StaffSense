import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import FeatureSelector from './components/FeatureSelector';
import Dashboard from './components/Dashboard';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [step, setStep] = useState(1); // 1: Upload, 2: Select, 3: Dashboard
  const [fileData, setFileData] = useState(null); // { columns, target_candidate, feature_importance }
  const [trainingResults, setTrainingResults] = useState(null);

  const handleUploadSuccess = (data) => {
    setFileData(data);
    setStep(2);
  };

  const handleTrainingSuccess = (results) => {
    setTrainingResults(results);
    setStep(3);
  };

  return (
    <div className="min-h-screen p-8 flex flex-col items-center max-w-7xl mx-auto">
      <header className="w-full flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
          Staff<span className="text-slate-100">Sense</span>
        </h1>
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 w-12 rounded-full transition-colors duration-500 ${step >= s ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-slate-700'}`}
            />
          ))}
        </div>
      </header>

      <main className="w-full flex-1 relative">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-2xl mx-auto"
            >
              <FileUpload onAnalysisComplete={handleUploadSuccess} />
            </motion.div>
          )}

          {step === 2 && fileData && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full"
            >
              <FeatureSelector
                data={fileData}
                onTrainComplete={handleTrainingSuccess}
                onBack={() => setStep(1)}
              />
            </motion.div>
          )}

          {step === 3 && trainingResults && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full"
            >
              <Dashboard results={trainingResults} onRestart={() => setStep(1)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
