import { Download, Sparkles } from 'lucide-react';

interface ExtractedTextProps {
  text: string;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export default function ExtractedText({ text, onAnalyze, isAnalyzing }: ExtractedTextProps) {
  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `extracted-text-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Extracted Text</h2>
          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600
                       text-white rounded-lg transition-colors duration-200"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
            <button
              onClick={onAnalyze}
              disabled={isAnalyzing}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500
                       text-white rounded-lg transition-colors duration-200 disabled:opacity-50
                       disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4 h-4" />
              {isAnalyzing ? 'Analyzing...' : 'Analyze Content'}
            </button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 max-h-96 overflow-y-auto">
          <pre className="text-gray-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">
            {text}
          </pre>
        </div>

        <div className="mt-4 text-sm text-gray-400">
          Character count: {text.length} | Word count: {text.split(/\s+/).filter(w => w).length}
        </div>
      </div>
    </div>
  );
}
