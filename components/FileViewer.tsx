import React from 'react';
import PdfViewer from './PdfViewer';
import MediaViewer from './MediaViewer';
import CodeViewer from './CodeViewer';

interface FileViewerProps {
  file: File;
  onBack: () => void;
}

const CODE_EXTENSIONS = ['xml', 'html', 'css', 'js', 'ts', 'jsx', 'tsx', 'java', 'kt', 'py', 'c', 'cpp', 'cs', 'go', 'rb', 'php', 'json', 'md'];

const getFileType = (file: File): 'pdf' | 'image' | 'video' | 'audio' | 'code' | 'unsupported' => {
  const extension = file.name.split('.').pop()?.toLowerCase() || '';

  if (file.type.startsWith('image/')) return 'image';
  if (file.type.startsWith('video/')) return 'video';
  if (file.type.startsWith('audio/')) return 'audio';
  if (file.type === 'application/pdf') return 'pdf';
  if (file.type.startsWith('text/') || CODE_EXTENSIONS.includes(extension)) return 'code';

  return 'unsupported';
}

const UnsupportedViewer: React.FC<{ file: File; onBack: () => void }> = ({ file, onBack }) => (
    <div className="text-center py-20 bg-white/10 rounded-lg backdrop-blur-sm">
        <h2 className="text-2xl font-bold text-white mb-2">Unsupported File Type</h2>
        <p className="text-white/80 max-w-md mx-auto">
            Preview is not available for <span className="font-semibold">{file.name}</span>.
        </p>
        <button onClick={onBack} className="mt-6 px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors">
            Back to List
        </button>
    </div>
);

const FileViewer: React.FC<FileViewerProps> = ({ file, onBack }) => {
  const fileType = getFileType(file);

  switch (fileType) {
    case 'pdf':
      return <PdfViewer file={file} onBack={onBack} />;
    case 'image':
    case 'video':
    case 'audio':
      return <MediaViewer file={file} type={fileType} onBack={onBack} />;
    case 'code':
      return <CodeViewer file={file} onBack={onBack} />;
    default:
      return <UnsupportedViewer file={file} onBack={onBack} />;
  }
};

export default FileViewer;