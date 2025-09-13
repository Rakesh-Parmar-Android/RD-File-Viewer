import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BackIcon } from './icons/BackIcon';

interface PdfViewerProps {
  file: File;
  onBack: () => void;
}

const PdfViewer: React.FC<PdfViewerProps> = ({ file, onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null); // Using any for pdfjsLib types
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPdf = async () => {
      setIsLoading(true);
      setError(null);
      setPdfDoc(null);
      try {
        const source = { data: await file.arrayBuffer() };
        const loadingTask = (window as any).pdfjsLib.getDocument(source);
        const doc = await loadingTask.promise;
        setPdfDoc(doc);
        setTotalPages(doc.numPages);
        setCurrentPage(1);
      } catch (err: any) {
        console.error('Failed to load PDF:', err);
        setError(err.message || 'Failed to load PDF.');
        setIsLoading(false);
      }
    };

    loadPdf();
  }, [file]);

  const renderPage = useCallback(async (pageNum: number) => {
    if (!pdfDoc) return;
    setIsLoading(true);
    try {
      const page = await pdfDoc.getPage(pageNum);
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const viewport = page.getViewport({ scale: 1.5 });
      const context = canvas.getContext('2d');
      if (!context) return;
      
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      };
      await page.render(renderContext).promise;
      setIsLoading(false);
    } catch (err) {
      console.error('Failed to render page:', err);
      setError('Failed to render page.');
      setIsLoading(false);
    }
  }, [pdfDoc]);

  useEffect(() => {
    if (pdfDoc) {
      renderPage(currentPage);
    }
  }, [pdfDoc, currentPage, renderPage]);

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-4xl p-4 bg-white/20 rounded-lg shadow-lg backdrop-blur-sm mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <button onClick={onBack} className="flex items-center gap-2 text-white font-semibold hover:text-cyan-300 transition-colors mb-4 sm:mb-0">
            <div className="w-6 h-6"><BackIcon /></div>
            Back to List
          </button>
          <h2 className="text-lg font-bold text-white text-center truncate px-2" title={file.name}>{file.name}</h2>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            <button onClick={goToPrevPage} disabled={currentPage <= 1 || isLoading} className="px-3 py-1 bg-white/30 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/40 transition-colors">Prev</button>
            <span className="text-white font-medium">Page {currentPage} of {totalPages || '...'}</span>
            <button onClick={goToNextPage} disabled={currentPage >= totalPages || isLoading} className="px-3 py-1 bg-white/30 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/40 transition-colors">Next</button>
          </div>
        </div>
      </div>
      
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-2xl overflow-auto">
        {error && <div className="p-8 text-center text-red-700 bg-red-100">{error}</div>}
        {isLoading && !error && (
            <div className="flex justify-center items-center h-96 text-slate-600">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700"></div>
                <span className="ml-4">Loading PDF...</span>
            </div>
        )}
        <canvas ref={canvasRef} className={`${isLoading ? 'hidden' : 'block'} w-full`}></canvas>
      </div>
    </div>
  );
};

export default PdfViewer;