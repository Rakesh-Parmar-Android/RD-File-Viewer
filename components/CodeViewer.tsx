import React, { useState, useEffect } from 'react';
import { BackIcon } from './icons/BackIcon';

declare const Prism: any;

interface CodeViewerProps {
  file: File;
  onBack: () => void;
}

const getLanguageClass = (filename: string): string => {
    const extension = filename.split('.').pop()?.toLowerCase();
    switch(extension) {
        case 'js':
        case 'jsx':
            return 'language-javascript';
        case 'ts':
        case 'tsx':
            return 'language-typescript';
        case 'css':
            return 'language-css';
        case 'html':
            return 'language-html';
        case 'xml':
            return 'language-xml';
        case 'java':
            return 'language-java';
        case 'kt':
            return 'language-kotlin';
        case 'json':
            return 'language-json';
        case 'md':
            return 'language-markdown';
        default:
            return 'language-clike';
    }
}

const CodeViewer: React.FC<CodeViewerProps> = ({ file, onBack }) => {
  const [content, setContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setContent(e.target?.result as string);
      setIsLoading(false);
    };
    reader.onerror = () => {
      setContent('Error reading file.');
      setIsLoading(false);
    }
    reader.readAsText(file);
  }, [file]);

  useEffect(() => {
    if (!isLoading && content) {
      Prism.highlightAll();
    }
  }, [isLoading, content]);

  const langClass = getLanguageClass(file.name);

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-6xl p-4 bg-white/20 rounded-lg shadow-lg backdrop-blur-sm mb-6">
        <div className="flex justify-between items-center">
          <button onClick={onBack} className="flex items-center gap-2 text-white font-semibold hover:text-cyan-300 transition-colors">
            <div className="w-6 h-6"><BackIcon /></div>
            Back to List
          </button>
          <h2 className="text-lg font-bold text-white text-center truncate px-2" title={file.name}>{file.name}</h2>
        </div>
      </div>
      <div className="w-full max-w-6xl text-left bg-[#2d2d2d] rounded-lg shadow-2xl overflow-auto max-h-[75vh]">
        {isLoading ? (
            <div className="flex justify-center items-center h-96 text-white/70">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white/80"></div>
                <span className="ml-4">Loading Content...</span>
            </div>
        ) : (
             <pre className="p-4"><code className={langClass}>{content}</code></pre>
        )}
      </div>
    </div>
  );
};

export default CodeViewer;