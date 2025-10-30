
import React, { useState } from 'react';
import { ImageStyle, AspectRatio } from '../types';
import { STYLE_OPTIONS, ASPECT_RATIO_OPTIONS, IMAGE_COUNT_OPTIONS } from '../constants';

interface ControlsProps {
  onGenerate: (prompt: string, style: ImageStyle, aspectRatio: AspectRatio, numberOfImages: number) => void;
  isLoading: boolean;
}

const Controls: React.FC<ControlsProps> = ({ onGenerate, isLoading }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [style, setStyle] = useState<ImageStyle>(ImageStyle.Photorealistic);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.Square);
  const [numberOfImages, setNumberOfImages] = useState<number>(1);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt, style, aspectRatio, numberOfImages);
    }
  };

  const commonInputClasses = "w-full bg-brand-blue-light border border-slate-600 rounded-md shadow-sm focus:ring-brand-gold focus:border-brand-gold transition duration-200 text-white placeholder-slate-400 p-2.5";
  const commonLabelClasses = "block mb-2 text-sm font-medium text-slate-300";

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl shadow-2xl space-y-6">
      <div>
        <label htmlFor="prompt" className={commonLabelClasses}>
          Your Vision
        </label>
        <textarea
          id="prompt"
          rows={3}
          className={commonInputClasses}
          placeholder="e.g., A majestic lion wearing a crown, sitting on a throne in a futuristic city"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="style" className={commonLabelClasses}>Style</label>
          <select id="style" className={commonInputClasses} value={style} onChange={(e) => setStyle(e.target.value as ImageStyle)} disabled={isLoading}>
            {STYLE_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="size" className={commonLabelClasses}>Size</label>
          <select id="size" className={commonInputClasses} value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as AspectRatio)} disabled={isLoading}>
            {ASPECT_RATIO_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="count" className={commonLabelClasses}>Number of Images</label>
          <select id="count" className={commonInputClasses} value={numberOfImages} onChange={(e) => setNumberOfImages(Number(e.target.value))} disabled={isLoading}>
            {IMAGE_COUNT_OPTIONS.map(count => (
              <option key={count} value={count}>{count}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || !prompt.trim()}
        className="w-full flex items-center justify-center bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-bold py-3 px-4 rounded-md shadow-lg transition-all duration-300 ease-in-out disabled:bg-slate-600 disabled:cursor-not-allowed disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-blue focus:ring-brand-gold"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          'Generate Image'
        )}
      </button>
    </form>
  );
};

export default Controls;
