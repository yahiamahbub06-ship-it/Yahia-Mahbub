
import React from 'react';
import { BotIcon, AlertTriangleIcon } from './icons';

interface AnalysisResultProps {
  result: string | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-4 bg-slate-700 rounded w-3/4"></div>
    <div className="h-4 bg-slate-700 rounded"></div>
    <div className="h-4 bg-slate-700 rounded w-5/6"></div>
    <div className="h-4 bg-slate-700 rounded w-1/2"></div>
  </div>
);

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, isLoading, error }) => {
  return (
    <div className="flex-grow bg-slate-900/70 rounded-lg p-4 w-full h-full overflow-y-auto custom-scrollbar">
      {isLoading && <LoadingSkeleton />}
      {error && (
        <div className="flex flex-col items-center justify-center h-full text-center text-red-400">
          <AlertTriangleIcon className="w-12 h-12 mb-4" />
          <p className="font-semibold">An Error Occurred</p>
          <p className="text-sm text-red-300">{error}</p>
        </div>
      )}
      {!isLoading && !error && !result && (
        <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
          <BotIcon className="w-12 h-12 mb-4" />
          <p className="font-semibold">Analysis will appear here</p>
          <p className="text-sm">Upload an image and click "Analyze" to begin.</p>
        </div>
      )}
      {result && (
         <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-slate-100 whitespace-pre-wrap">
          {result.split('\n').map((line, index) => {
            // This is a simple markdown-like formatter for bolding with asterisks
            const parts = line.split(/(\*\*.*?\*\*)/g);
            return (
              <p key={index}>
                {parts.map((part, i) =>
                  part.startsWith('**') && part.endsWith('**') ? (
                    <strong key={i}>{part.slice(2, -2)}</strong>
                  ) : (
                    part
                  )
                )}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AnalysisResult;
