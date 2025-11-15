import { useState, useRef } from 'react';
import { Upload, FileText, Image as ImageIcon } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
}

export default function FileUpload({ onFileSelect, isProcessing }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      validateAndSetFile(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndSetFile(file);
    }
  };

  const validateAndSetFile = (file: File) => {
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    const maxSize = 10 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      alert('Invalid file type. Please upload PDF, JPG, or PNG files.');
      return;
    }

    if (file.size > maxSize) {
      alert('File size exceeds 10MB limit.');
      return;
    }

    setSelectedFile(file);
    onFileSelect(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const getFileIcon = () => {
    if (!selectedFile) return <Upload className="w-16 h-16 mb-4" />;
    if (selectedFile.type === 'application/pdf') return <FileText className="w-16 h-16 mb-4 text-blue-400" />;
    return <ImageIcon className="w-16 h-16 mb-4 text-green-400" />;
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
          transition-all duration-300 hover:border-blue-400 hover:bg-gray-800/50
          ${isDragging ? 'border-blue-400 bg-gray-800/50 scale-105' : 'border-gray-600'}
          ${isProcessing ? 'pointer-events-none opacity-50' : ''}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFileInput}
          className="hidden"
          disabled={isProcessing}
        />

        <div className="flex flex-col items-center">
          {getFileIcon()}

          {selectedFile ? (
            <>
              <h3 className="text-xl font-semibold mb-2 text-white">{selectedFile.name}</h3>
              <p className="text-gray-400 mb-4">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
              {!isProcessing && (
                <p className="text-sm text-gray-500">Click to select a different file</p>
              )}
            </>
          ) : (
            <>
              <h3 className="text-xl font-semibold mb-2 text-white">
                Upload PDF or Image
              </h3>
              <p className="text-gray-400 mb-4">
                Drag and drop your file here, or click to browse
              </p>
              <p className="text-sm text-gray-500">
                Supports: PDF, JPG, PNG (Max 10MB)
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
