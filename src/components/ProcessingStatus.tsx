import { Loader2 } from 'lucide-react';

interface ProcessingStatusProps {
  message: string;
  progress?: number;
}

export default function ProcessingStatus({ message, progress }: ProcessingStatusProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-700">
        <div className="flex flex-col items-center">
          <Loader2 className="w-12 h-12 text-blue-400 animate-spin mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">{message}</h3>
          {progress !== undefined && (
            <>
              <div className="w-full max-w-md bg-gray-700 rounded-full h-3 mt-4 overflow-hidden">
                <div
                  className="bg-blue-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-gray-400 mt-2 text-sm">{progress}% complete</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
