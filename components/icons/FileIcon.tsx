import React from 'react';
import { PdfIcon } from './PdfIcon';
import { ImageIcon } from './ImageIcon';
import { VideoIcon } from './VideoIcon';
import { AudioIcon } from './AudioIcon';
import { CodeIcon } from './CodeIcon';
import { DocumentIcon } from './DocumentIcon';

interface FileIconProps {
    file: File;
}

export const FileIcon: React.FC<FileIconProps> = ({ file }) => {
    if (file.type.startsWith('image/')) {
        return <ImageIcon />;
    }
    if (file.type.startsWith('video/')) {
        return <VideoIcon />;
    }
    if (file.type.startsWith('audio/')) {
        return <AudioIcon />;
    }
    if (file.type === 'application/pdf') {
        return <PdfIcon />;
    }
    if (file.type.startsWith('text/')) {
        return <CodeIcon />;
    }

    const extension = file.name.split('.').pop()?.toLowerCase();
    const codeExtensions = ['xml', 'html', 'css', 'js', 'ts', 'jsx', 'tsx', 'java', 'kt', 'py', 'c', 'cpp', 'cs', 'go', 'rb', 'php', 'json', 'md'];

    if (extension && codeExtensions.includes(extension)) {
        return <CodeIcon />;
    }

    return <DocumentIcon />; // Fallback icon
};