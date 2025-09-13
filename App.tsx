import React, { useState, useCallback } from 'react';
import { View } from './types';
import Header from './components/Header';
import FileGrid from './components/PdfGrid';
import FileViewer from './components/FileViewer';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.LIST);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [history, setHistory] = useState<File[]>([]);

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setView(View.VIEWER);
    // Add to history if not already the most recent one
    setHistory(prev => {
      const newHistory = prev.filter(p => p.name !== file.name || p.lastModified !== file.lastModified);
      return [file, ...newHistory];
    });
  }, []);

  const handleBackToList = useCallback(() => {
    setView(View.LIST);
    setSelectedFile(null);
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Add new files to the front of the history
      setHistory(prev => {
        const newHistory = prev.filter(p => p.name !== file.name || p.lastModified !== file.lastModified);
        return [file, ...newHistory];
      });
      setSelectedFile(file);
      setView(View.VIEWER);
    }
  };

  const gradientBackground = "bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900";

  return (
    <div className={`min-h-screen w-full font-sans text-white ${gradientBackground}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header onFileUpload={handleFileUpload} />
        
        {view === View.LIST ? (
          <FileGrid 
            files={history}
            onFileSelect={handleFileSelect}
          />
        ) : selectedFile ? (
          <FileViewer file={selectedFile} onBack={handleBackToList} />
        ) : null}
      </div>
    </div>
  );
};

export default App;