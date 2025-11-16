
import React, { useState, useEffect } from 'react';
import { CopyIcon, CheckIcon } from './IconComponents';

interface GeneratedContentProps {
  content: string;
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-4 bg-slate-700 rounded w-3/4"></div>
      <div className="h-4 bg-slate-700 rounded"></div>
      <div className="h-4 bg-slate-700 rounded"></div>
      <div className="h-4 bg-slate-700 rounded w-5/6"></div>
    </div>
);


const GeneratedContent: React.FC<GeneratedContentProps> = ({ content, isLoading, error }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
  };
  
  const hasContent = !isLoading && !error && content;

  return (
    <section id="result" className="mb-12">
        <div className="relative bg-slate-800 border border-slate-700 rounded-2xl p-6 min-h-[200px] shadow-lg">
            {hasContent && (
                <button
                    onClick={handleCopy}
                    className="absolute top-4 right-4 bg-slate-700 hover:bg-slate-600 text-slate-300 p-2 rounded-lg transition duration-200"
                    aria-label="Copy to clipboard"
                >
                    {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
                </button>
            )}

            {isLoading && <LoadingSkeleton />}
            
            {error && (
                <div className="text-red-400 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <p>{error}</p>
                </div>
            )}
            
            {hasContent ? (
                <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-slate-100 max-w-none whitespace-pre-wrap font-sans">
                    {content}
                </div>
            ) : !isLoading && !error && (
                <div className="flex items-center justify-center h-full text-slate-500">
                    <p>Your generated content will appear here.</p>
                </div>
            )}
        </div>
    </section>
  );
};

export default GeneratedContent;
