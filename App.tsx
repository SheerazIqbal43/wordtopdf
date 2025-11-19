import React, { useState, useCallback } from 'react';
import { Dropzone } from './components/Dropzone';
import { DocumentPreview } from './components/DocumentPreview';
import { ProcessingStatus } from './components/ProcessingStatus';
import { ConversionMode, ConversionState, ProcessedDocument } from './types';
import { parseWordDocument, extractRawText } from './services/documentService';
import { enhanceDocumentContent } from './services/geminiService';
import { FileText, Sparkles, ChevronRight, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [conversionMode, setConversionMode] = useState<ConversionMode>(ConversionMode.DIRECT);
  const [state, setState] = useState<ConversionState>({
    isProcessing: false,
    progress: 0,
    error: null,
    success: false,
  });
  const [processedDoc, setProcessedDoc] = useState<ProcessedDocument | null>(null);

  const handleFileAccepted = (acceptedFile: File) => {
    setFile(acceptedFile);
    setState(prev => ({ ...prev, error: null }));
  };

  const resetApp = () => {
    setFile(null);
    setProcessedDoc(null);
    setState({
      isProcessing: false,
      progress: 0,
      error: null,
      success: false,
    });
  };

  const processFile = async () => {
    if (!file) return;

    setState(prev => ({ ...prev, isProcessing: true, error: null }));

    try {
      let htmlContent = '';

      if (conversionMode === ConversionMode.DIRECT) {
        // Direct conversion using Mammoth
        htmlContent = await parseWordDocument(file);
      } else {
        // AI Enhanced conversion
        const rawText = await extractRawText(file);
        if (!process.env.API_KEY) {
            throw new Error("Gemini API Key is not configured.");
        }
        htmlContent = await enhanceDocumentContent(rawText);
      }

      setProcessedDoc({
        html: htmlContent,
        fileName: file.name,
        originalSize: file.size,
      });
      setState(prev => ({ ...prev, isProcessing: false, success: true }));

    } catch (err: any) {
      console.error("Processing failed:", err);
      setState(prev => ({ 
        ...prev, 
        isProcessing: false, 
        error: err.message || "An unexpected error occurred during conversion." 
      }));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={resetApp}>
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="font-serif font-bold text-xl text-slate-800 tracking-tight">DocuFlow</span>
          </div>
          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            v1.0 • Gemini Powered
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center">
        
        {!processedDoc && !state.isProcessing && (
          <div className="w-full max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif font-semibold text-slate-900">
                Convert Word to PDF <br/>
                <span className="text-indigo-600">Intelligently</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Drop your .docx file below. Choose standard conversion for speed, or Gemini AI for professional reformatting and cleanup.
              </p>
            </div>

            {/* Upload Area */}
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
              {!file ? (
                <Dropzone onFileAccepted={handleFileAccepted} />
              ) : (
                <div className="p-8 flex flex-col items-center space-y-6">
                   <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 w-full max-w-md">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                        <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                      <button 
                        onClick={() => setFile(null)}
                        className="text-slate-400 hover:text-red-500 text-sm font-medium px-2 py-1"
                      >
                        Change
                      </button>
                   </div>

                   {/* Mode Selection */}
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
                      <button
                        onClick={() => setConversionMode(ConversionMode.DIRECT)}
                        className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 group
                          ${conversionMode === ConversionMode.DIRECT 
                            ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' 
                            : 'border-slate-200 hover:border-indigo-300 bg-white'}
                        `}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Zap className={`w-5 h-5 ${conversionMode === ConversionMode.DIRECT ? 'text-indigo-600' : 'text-slate-400'}`} />
                          {conversionMode === ConversionMode.DIRECT && <div className="w-2 h-2 rounded-full bg-indigo-600"></div>}
                        </div>
                        <h3 className="font-semibold text-slate-900">Direct Convert</h3>
                        <p className="text-xs text-slate-500 mt-1">Fast, instant conversion. Keeps original layout exactly as extracted.</p>
                      </button>

                      <button
                        onClick={() => setConversionMode(ConversionMode.AI_ENHANCED)}
                        className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 group
                          ${conversionMode === ConversionMode.AI_ENHANCED 
                            ? 'border-purple-600 bg-purple-50 ring-1 ring-purple-600' 
                            : 'border-slate-200 hover:border-purple-300 bg-white'}
                        `}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Sparkles className={`w-5 h-5 ${conversionMode === ConversionMode.AI_ENHANCED ? 'text-purple-600' : 'text-slate-400'}`} />
                           {conversionMode === ConversionMode.AI_ENHANCED && <div className="w-2 h-2 rounded-full bg-purple-600"></div>}
                        </div>
                        <h3 className="font-semibold text-slate-900">AI Enhanced</h3>
                        <p className="text-xs text-slate-500 mt-1">Uses Gemini 2.5 Flash to fix formatting, typos, and style professionally.</p>
                      </button>
                   </div>

                   <button
                    onClick={processFile}
                    className="group relative flex items-center justify-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-all hover:shadow-xl hover:scale-[1.02] active:scale-95 w-full max-w-xs"
                   >
                     <span>Convert to PDF</span>
                     <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>
              )}
            </div>

            {state.error && (
               <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-lg text-center text-sm max-w-lg mx-auto">
                 {state.error}
               </div>
            )}
          </div>
        )}

        {state.isProcessing && (
          <ProcessingStatus mode={conversionMode} />
        )}

        {processedDoc && (
          <DocumentPreview 
            htmlContent={processedDoc.html} 
            fileName={processedDoc.fileName}
            onReset={resetApp}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 bg-white mt-auto">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} DocuFlow. Built with React, Mammoth.js & Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
