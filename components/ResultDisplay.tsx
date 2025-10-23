
import React from 'react';
import Spinner from './Spinner';
import DownloadIcon from './icons/DownloadIcon';

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  generatedImageUrls: string[];
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, generatedImageUrls }) => {
  const handleDownload = (url: string, index: number) => {
    const link = document.createElement('a');
    link.href = url;
    const mimeType = url.substring(url.indexOf(':') + 1, url.indexOf(';'));
    const extension = mimeType.split('/')[1] || 'png';
    link.download = `generated-image-${index + 1}.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center text-center text-gray-400">
        <Spinner />
        <p className="mt-4 text-lg">Generating your vision...</p>
        <p className="text-sm">This might take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 bg-red-900/50 border border-red-700 p-4 rounded-lg">
        <h3 className="font-bold">An Error Occurred</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (generatedImageUrls.length > 0) {
    return (
      <div className={`grid gap-4 w-full h-full ${generatedImageUrls.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {generatedImageUrls.map((url, index) => (
          <div key={index} className="relative group w-full aspect-square bg-gray-900 rounded-lg overflow-hidden">
            <img
              src={url}
              alt={`Generated result ${index + 1}`}
              className="w-full h-full object-contain"
            />
            <button
              onClick={() => handleDownload(url, index)}
              className="absolute top-2 right-2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
              aria-label="Download image"
            >
              <DownloadIcon className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="text-center text-gray-500">
      <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <h3 className="mt-2 text-sm font-medium text-gray-300">Your generated image(s) will appear here</h3>
      <p className="mt-1 text-sm text-gray-500">
        Upload an image and write a prompt to get started.
      </p>
    </div>
  );
};

export default ResultDisplay;
