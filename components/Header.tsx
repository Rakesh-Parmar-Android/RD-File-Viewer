import React from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface HeaderProps {
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Header: React.FC<HeaderProps> = ({ onFileUpload }) => {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-center mb-8 pb-4 border-b border-white/30">
      <h1 className="text-4xl font-bold text-white drop-shadow-md mb-4 sm:mb-0">
        RD File Viewer
      </h1>
      <label className="flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-lg cursor-pointer hover:bg-white/30 transition-colors shadow-lg backdrop-blur-sm">
        <UploadIcon />
        <span>Upload File</span>
        <input 
          type="file" 
          className="hidden" 
          onChange={onFileUpload}
        />
      </label>
    </header>
  );
};

export default Header;