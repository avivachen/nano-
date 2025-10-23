
import React from 'react';
import { UploadedFile } from '../types';
import UploadIcon from './icons/UploadIcon';
import TrashIcon from './icons/TrashIcon';

interface ImageUploaderProps {
  onImageUpload: (files: FileList) => void;
  uploadedImages: UploadedFile[];
  onRemoveImage: (index: number) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, uploadedImages, onRemoveImage }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onImageUpload(event.target.files);
      event.target.value = ''; // Reset input to allow re-uploading the same file
    }
  };

  return (
    <div className="space-y-4">
      <label htmlFor="file-upload" className="relative cursor-pointer bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold rounded-lg border-2 border-dashed border-gray-500 flex flex-col items-center justify-center p-6 transition-colors duration-300">
        <UploadIcon className="w-10 h-10 mb-2" />
        <span className="text-center">Click to upload images</span>
        <span className="text-xs text-gray-400 mt-1">PNG, JPG, GIF up to 10MB</span>
        <input id="file-upload" name="file-upload" type="file" multiple className="sr-only" onChange={handleFileChange} accept="image/*" />
      </label>
      
      {uploadedImages.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {uploadedImages.map((image, index) => (
            <div key={index} className="relative group">
              <img src={image.previewUrl} alt={`preview ${index}`} className="w-full h-24 object-cover rounded-md" />
              <button
                onClick={() => onRemoveImage(index)}
                className="absolute top-1 right-1 bg-red-600/70 hover:bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
