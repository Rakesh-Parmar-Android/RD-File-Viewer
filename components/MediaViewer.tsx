import React, { useState, useEffect } from 'react';
import { BackIcon } from './icons/BackIcon';

interface MediaViewerProps {
  file: File;
  type: 'image' | 'video' | 'audio';
  onBack: () => void;
}

const MediaViewer: React.FC<MediaViewerProps> = ({ file, type, onBack }) => {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setObjectUrl(url);

    return () => {
      URL.revokeObjectURL(url);
      setObjectUrl(null);
    };
  }, [file]);

  const renderMedia = () => {
    if (!objectUrl) return null;

    switch (type) {
      case 'image':
        return <img src={objectUrl} alt={file.name} className="max-w-full max-h-[80vh] object-contain" />;
      case 'video':
        return <video src={objectUrl} controls className="w-full rounded-lg" />;
      case 'audio':
        return <audio src={objectUrl} controls className="w-full" />;
      default:
        return null;
    }
  };
  
  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-4xl p-4 bg-white/20 rounded-lg shadow-lg backdrop-blur-sm mb-6">
        <div className="flex justify-between items-center">
          <button onClick={onBack} className="flex items-center gap-2 text-white font-semibold hover:text-cyan-300 transition-colors">
            <div className="w-6 h-6"><BackIcon /></div>
            Back to List
          </button>
          <h2 className="text-lg font-bold text-white text-center truncate px-2" title={file.name}>{file.name}</h2>
        </div>
      </div>
      <div className="w-full max-w-4xl flex justify-center items-center p-4 bg-black/20 rounded-lg">
        {renderMedia()}
      </div>
    </div>
  );
};

export default MediaViewer;