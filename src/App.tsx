import { useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import FileUpload from './components/FileUpload';
import ProcessingStatus from './components/ProcessingStatus';
import ExtractedText from './components/ExtractedText';
import AnalysisDashboard from './components/AnalysisDashboard';
import { extractTextFromPDF } from './utils/pdfExtractor';
import { extractTextFromImage } from './utils/ocrExtractor';
import { analyzeContent } from './utils/analyzer';
import { AnalysisResult } from './types/analysis';

type AppState = 'upload' | 'processing' | 'extracted' | 'analyzing' | 'results';

function App() {
  const [state, setState] = useState<AppState>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [processingMessage, setProcessingMessage] = useState('');
  const [ocrProgress, setOcrProgress] = useState(0);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setState('processing');

    try {
      let text = '';

      if (file.type === 'application/pdf') {
        setProcessingMessage('Extracting text from PDF...');
        text = await extractTextFromPDF(file);
      } else {
        setProcessingMessage('Recognizing text from image...');
        text = await extractTextFromImage(file, (progress) => {
          setOcrProgress(progress);
        });
      }

      if (!text || text.trim().length === 0) {
        alert('No text could be extracted from the file.');
        setState('upload');
        return;
      }

      setExtractedText(text);
      setState('extracted');
    } catch (error) {
      console.error('Extraction error:', error);
      alert('Failed to extract text from the file. Please try again.');
      setState('upload');
    }
  };

  const handleAnalyze = async () => {
    setState('analyzing');
    setProcessingMessage('Analyzing content...');

    try {
      const result = await analyzeContent(extractedText);
      setAnalysisResult(result);
      setState('results');
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Failed to analyze content. Please try again.');
      setState('extracted');
    }
  };

  const handleReset = () => {
    setState('upload');
    setSelectedFile(null);
    setExtractedText('');
    setAnalysisResult(null);
    setOcrProgress(0);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-blue-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Social Media Content Analyzer
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            Upload PDF or Image • Extract Text • Analyze Content
          </p>
        </header>

        {state !== 'upload' && (
          <button
            onClick={handleReset}
            className="mb-6 flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700
                     text-white rounded-lg transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Start Over
          </button>
        )}

        <main>
          {state === 'upload' && (
            <FileUpload onFileSelect={handleFileSelect} isProcessing={false} />
          )}

          {(state === 'processing' || state === 'analyzing') && (
            <ProcessingStatus
              message={processingMessage}
              progress={state === 'processing' && selectedFile?.type !== 'application/pdf' ? ocrProgress : undefined}
            />
          )}

          {state === 'extracted' && (
            <ExtractedText
              text={extractedText}
              onAnalyze={handleAnalyze}
              isAnalyzing={false}
            />
          )}

          {state === 'results' && analysisResult && (
            <>
              <ExtractedText
                text={extractedText}
                onAnalyze={handleAnalyze}
                isAnalyzing={false}
              />
              <div className="mt-8">
                <AnalysisDashboard analysis={analysisResult} />
              </div>
            </>
          )}
        </main>

        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>Powered by JavaScript NLP Libraries • PDF.js • Tesseract.js</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
