
export interface UploadedFile {
  file: File;
  previewUrl: string;
}

export interface ImagePart {
  inlineData: {
    data: string;
    mimeType: string;
  };
}
