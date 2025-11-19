import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { ConversionMode } from '../types';

interface ProcessingStatusProps {
  mode: ConversionMode;
}

export const ProcessingStatus: React.FC<ProcessingStatusProps> = ({ mode }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in-95 duration-300">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full animate-pulse"></div>
        <div className="relative bg-white p-4 rounded-full shadow-lg border border-slate-100">
          {mode === ConversionMode.AI_ENHANCED ? (
            <Sparkles className="w-8 h-8 text-purple-600 animate-spin-slow" />
          ) : (
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          )}
        </div>
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-2">
        {mode === ConversionMode.AI_ENHANCED ? 'Enhancing with Gemini AI...' : 'Converting Document...'}
      </h3>
      <p className="text-slate-500 max-w-xs mx-auto">
        {mode === ConversionMode.AI_ENHANCED 
          ? 'Polishing typography, fixing structure, and formatting for professional PDF output.' 
          : 'Extracting content and preparing your PDF preview.'}
      </p>
    </div>
  );
};
