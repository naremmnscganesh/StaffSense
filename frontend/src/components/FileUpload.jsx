import React, { useState, useRef } from 'react';
import { Upload, FileText, Loader2, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

const FileUpload = ({ onAnalysisComplete }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleFile = (selectedFile) => {
        if (selectedFile.type !== "text/csv" && !selectedFile.name.endsWith('.csv')) {
            setError("Please upload a CSV file.");
            return;
        }
        setFile(selectedFile);
        setError(null);
    };

    const uploadAndAnalyze = async () => {
        if (!file) return;

        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            // 1. Upload
            await axios.post('http://localhost:8000/api/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            // 2. Analyze
            const response = await axios.get('http://localhost:8000/api/analyze');
            onAnalysisComplete(response.data);

        } catch (err) {
            console.error(err);
            setError("Failed to upload or analyze file. Is the backend running?");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel p-10 text-center">
            <h2 className="text-2xl font-semibold mb-6">Upload Dataset</h2>

            <div
                className={`border-3 border-dashed rounded-2xl p-12 transition-all duration-300 cursor-pointer ${isDragging
                        ? 'border-blue-500 bg-blue-500/10'
                        : file
                            ? 'border-green-500/50 bg-green-500/5'
                            : 'border-slate-600 hover:border-slate-500 hover:bg-slate-700/30'
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept=".csv"
                    onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                />

                <div className="flex flex-col items-center gap-4">
                    <div className={`p-4 rounded-full ${file ? 'bg-green-500/20' : 'bg-slate-700/50'}`}>
                        {file ? (
                            <CheckCircle className="w-10 h-10 text-green-400" />
                        ) : (
                            <Upload className="w-10 h-10 text-blue-400" />
                        )}
                    </div>

                    <div>
                        {file ? (
                            <p className="text-lg font-medium text-slate-200">{file.name}</p>
                        ) : (
                            <>
                                <p className="text-lg font-medium text-slate-200">Drag & Drop or Click to Upload</p>
                                <p className="text-sm text-slate-400 mt-2">Supported formats: CSV</p>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {error && (
                <p className="text-red-400 mt-4 text-sm bg-red-400/10 py-2 rounded-lg">{error}</p>
            )}

            <div className="mt-8 flex justify-center">
                <button
                    onClick={uploadAndAnalyze}
                    disabled={!file || loading}
                    className={`btn-primary w-full max-w-xs flex items-center justify-center gap-2 ${(!file || loading) && 'opacity-50 cursor-not-allowed'}`}
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        <>
                            <FileText className="w-5 h-5" />
                            Analyze Data
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default FileUpload;
