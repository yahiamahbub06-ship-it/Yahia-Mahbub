
import React, { useState, useCallback } from 'react';
import { analyzeImage } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import AnalysisResult from './components/AnalysisResult';
import { ImageIcon, SparklesIcon, XCircleIcon } from './components/icons';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback((file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageDataUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
    setAnalysisResult(null);
    setError(null);
  }, []);

  const handleClear = useCallback(() => {
    setImageFile(null);
    setImageDataUrl(null);
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  }, []);
  
  const handleAnalyze = useCallback(async () => {
    if (!imageFile) {
      setError("Please select an image first.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeImage(imageFile);
      setAnalysisResult(result);
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Analysis failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600 flex items-center justify-center gap-3">
          <ImageIcon className="w-10 h-10" />
          Gemini Image Analyzer
        </h1>
        <p className="text-slate-400 mt-2 text-lg">Upload an image and let AI reveal its story.</p>
      </header>

      <main className="w-full max-w-5xl flex-grow grid md:grid-cols-2 gap-8">
        <div className="flex flex-col bg-slate-800/50 rounded-2xl p-6 shadow-lg border border-slate-700">
          <h2 className="text-2xl font-semibold text-slate-200 mb-4">1. Upload Image</h2>
          <div className="flex-grow flex flex-col items-center justify-center">
            {imageDataUrl ? (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden group">
                <img src={imageDataUrl} alt="Selected preview" className="w-full h-full object-contain" />
                <button 
                  onClick={handleClear} 
                  className="absolute top-2 right-2 p-1.5 bg-black/50 rounded-full text-white/70 hover:text-white hover:bg-black/70 transition-all duration-200"
                  aria-label="Clear image"
                >
                  <XCircleIcon className="w-6 h-6" />
                </button>
              </div>
            ) : (
              <ImageUploader onImageSelect={handleImageSelect} />
            )}
          </div>
          <button 
            onClick={handleAnalyze} 
            disabled={!imageFile || isLoading}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <SparklesIcon className="w-5 h-5" />
                Analyze Image
              </>
            )}
          </button>
        </div>
        
        <div className="flex flex-col bg-slate-800/50 rounded-2xl p-6 shadow-lg border border-slate-700">
           <h2 className="text-2xl font-semibold text-slate-200 mb-4">2. AI Analysis</h2>
          <AnalysisResult result={analysisResult} isLoading={isLoading} error={error} />
        </div>
      </main>

       <footer className="w-full max-w-5xl text-center mt-8 text-slate-500">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
