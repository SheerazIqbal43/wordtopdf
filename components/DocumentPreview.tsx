import React from 'react';
import { FileCheck, Download, Sparkles, RotateCcw } from 'lucide-react';
import { generatePdf } from '../services/pdfService';

interface DocumentPreviewProps {
  htmlContent: string;
  fileName: string;
  onReset: () => void;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ htmlContent, fileName, onReset }) => {
  const [isDownloading, setIsDownloading] = React.useState(false);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      const outputName = fileName.replace(/\.(doc|docx)$/i, '');
      await generatePdf('document-preview-content', outputName);
    } catch (err) {
      console.error(err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-200 sticky top-4 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
            <FileCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 truncate max-w-[200px] sm:max-w-xs">
              {fileName}
            </h3>
            <p className="text-xs text-slate-500">Ready for export</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
            title="Convert another file"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-all hover:shadow-lg disabled:opacity-70 disabled:cursor-wait"
          >
            {isDownloading ? (
              <span className="animate-pulse">Processing...</span>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-slate-200 p-8 rounded-xl overflow-auto max-h-[80vh] shadow-inner">
        <div 
          id="document-preview-content"
          className="bg-white shadow-xl mx-auto min-h-[297mm] w-[210mm] p-[20mm] text-slate-900 print-content"
          style={{ transformOrigin: 'top center' }}
        >
          <div 
            className="prose prose-slate max-w-none prose-headings:font-serif"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </div>
      </div>
    </div>
  );
};
