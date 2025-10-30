
import React, { useState } from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon, CopyIcon } from './IconComponents';

interface ImageCardProps {
  image: GeneratedImage;
}

const ImageCard: React.FC<ImageCardProps> = ({ image }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  // Function to handle downloading the image
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.src;
    link.download = `lumora-ai-image-${Date.now()}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Function to copy the prompt to the clipboard
  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(image.prompt).then(() => {
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2000); // Reset after 2 seconds
    });
  };

  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg bg-slate-800 border border-slate-700 aspect-square">
      <img
        src={image.src}
        alt={image.prompt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <div className="w-full flex justify-end items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleCopyPrompt}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm transition-colors"
            title="Copy Prompt"
          >
            {copyStatus === 'copied' ? (
                <span className="text-xs px-2">Copied!</span>
            ) : (
                <CopyIcon className="w-5 h-5" />
            )}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm transition-colors"
            title="Download Image"
          >
            <DownloadIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
