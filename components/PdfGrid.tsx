import React from 'react';
import { FileIcon } from './icons/FileIcon';

interface FileGridProps {
  files: File[];
  onFileSelect: (file: File) => void;
}

const FileGrid: React.FC<FileGridProps> = ({ files, onFileSelect }) => {
  
  const FileItem = ({ file }: { file: File }) => (
    <div
      onClick={() => onFileSelect(file)}
      className="group flex flex-col items-center justify-center p-4 bg-white/10 rounded-lg shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-300 hover:bg-white/20 hover:scale-105"
      role="button"
      aria-label={`Open ${file.name}`}
    >
      <div className="text-cyan-300 w-16 h-16 mb-3 transition-transform duration-300 group-hover:scale-110">
        <FileIcon file={file} />
      </div>
      <p className="text-white text-center text-sm font-medium break-words w-full">
        {file.name}
      </p>
    </div>
  );

  return (
    <div>
      {files.length === 0 ? (
        <div className="text-center py-20 bg-white/10 rounded-lg backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-white mb-2">Welcome to RD File Viewer</h2>
          <p className="text-white/80">You have no recent files.</p>
          <p className="text-white/60 mt-4">
            Click the "Upload File" button to choose a file and get started.
          </p>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-semibold text-white mb-6 pb-2 border-b border-white/20">
            Recently Opened
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {files.map(file => <FileItem key={file.name + file.lastModified} file={file} />)}
          </div>
        </>
      )}
    </div>
  );
};

export default FileGrid;