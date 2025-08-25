import React from 'react';
import 'tailwindcss/tailwind.css';

interface FileUploadProps {
  onUpload: (files: FileList | null) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUpload(event.target.files);
  };

  return (
    <input
      type="file"
      onChange={handleFileChange}
      className={className}
      aria-label="file upload"
    />
  );
};

export default FileUpload;
