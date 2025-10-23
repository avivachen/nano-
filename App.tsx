
import React, { useState, useCallback } from 'react';
import { generateImages } from './services/geminiService';
import { UploadedFile } from './types';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PromptInput from './components/PromptInput';
import ResultDisplay from './components/ResultDisplay';
import { fileToBase64 } from './utils/fileUtils';
import HistoryControls from './components/HistoryControls';

type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

const aspectRatioOptions: { value: AspectRatio; label: string }[] = [
    { value: '1:1', label: '1:1' },
    { value: '9:16', label: '9:16' },
    { value: '16:9', label: '16:9' },
    { value: '3:4', label: '3:4' },
    { value: '4:3', label: '4:3' },
];

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [promptHistory, setPromptHistory] = useState<string[]>([]);
  const [uploadedImages, setUploadedImages] = useState<UploadedFile[]>([]);
  const [history, setHistory] = useState<string[][]>([[]]);
  const [currentHistoryIndex, setCurrentHistoryIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [numberOfImages, setNumberOfImages] = useState<number>(1);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');

  const generatedImageUrls = history[currentHistoryIndex] || [];
  const canUndo = currentHistoryIndex > 0;
  const canRedo = currentHistoryIndex < history.length - 1;

  const handleImageUpload = (files: FileList) => {
    const newFiles = Array.from(files).map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setUploadedImages((prev) => [...prev, ...newFiles]);
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setUploadedImages((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    );
  };

  const handleSubmit = useCallback(async () => {
    if (!prompt) {
      setError('Please enter a prompt.');
      return;
    }
    
    if (!promptHistory.includes(prompt)) {
      setPromptHistory(prev => [prompt, ...prev]);
    }

    setIsLoading(true);
    setError(null);

    try {
      const imageParts = await Promise.all(
        uploadedImages.map(async (uploadedFile) => {
          const base64Data = await fileToBase64(uploadedFile.file);
          return {
            inlineData: {
              data: base64Data.split(',')[1],
              mimeType: uploadedFile.file.type,
            },
          };
        })
      );

      const results = await generateImages(prompt, imageParts, numberOfImages, aspectRatio);
      const newHistory = history.slice(0, currentHistoryIndex + 1);
      newHistory.push(results);
      setHistory(newHistory);
      setCurrentHistoryIndex(newHistory.length - 1);

    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, uploadedImages, numberOfImages, aspectRatio, history, currentHistoryIndex, promptHistory]);

  const handleUndo = () => {
    if (canUndo) {
      setCurrentHistoryIndex(currentHistoryIndex - 1);
    }
  };

  const handleRedo = () => {
    if (canRedo) {
      setCurrentHistoryIndex(currentHistoryIndex - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Controls */}
          <div className="flex flex-col space-y-6 bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
            <ImageUploader
              onImageUpload={handleImageUpload}
              uploadedImages={uploadedImages}
              onRemoveImage={handleRemoveImage}
            />
            <PromptInput
              prompt={prompt}
              onPromptChange={setPrompt}
              isLoading={isLoading}
              promptHistory={promptHistory}
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Number of Images
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        onClick={() => setNumberOfImages(num)}
                        disabled={isLoading}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          numberOfImages === num
                            ? 'bg-indigo-600 text-white shadow-md'
                            : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-300 mb-2">
                     Aspect Ratio
                   </label>
                   <div className="grid grid-cols-5 gap-2">
                     {aspectRatioOptions.map(({value, label}) => (
                       <button
                         key={value}
                         onClick={() => setAspectRatio(value)}
                         disabled={isLoading}
                         className={`px-3 py-2 rounded-md text-xs font-mono transition-colors ${
                           aspectRatio === value
                             ? 'bg-indigo-600 text-white shadow-md'
                             : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                         }`}
                         title={label}
                       >
                         {label}
                       </button>
                     ))}
                   </div>
                 </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isLoading || !prompt}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : (
                'Generate Image'
              )}
            </button>
          </div>

          {/* Right Column: Output */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 flex flex-col items-center justify-center min-h-[300px] lg:min-h-0 space-y-4">
            <HistoryControls
                onUndo={handleUndo}
                onRedo={handleRedo}
                canUndo={canUndo}
                canRedo={canRedo}
            />
            <div className="w-full h-full flex items-center justify-center">
                <ResultDisplay
                isLoading={isLoading}
                error={error}
                generatedImageUrls={generatedImageUrls}
                />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
