
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import ImageGrid from './components/ImageGrid';
import { generateImages } from './services/geminiService';
import type { GeneratedImage, ImageStyle, AspectRatio } from './types';
import ApiKeyInstructions from './components/ApiKeyInstructions';

const App: React.FC = () => {
  // State to hold the generated images
  const [images, setImages] = useState<GeneratedImage[]>([]);
  // State to manage loading status
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // State to hold any potential errors
  const [error, setError] = useState<string | null>(null);

  /**
   * Handles the image generation process.
   * This function is passed down to the Controls component.
   */
  const handleGenerate = useCallback(async (
    prompt: string,
    style: ImageStyle,
    aspectRatio: AspectRatio,
    numberOfImages: number
  ) => {
    // Start loading and clear previous state
    setIsLoading(true);
    setError(null);
    setImages([]); // Clear previous images

    try {
      // Call the Gemini service to generate images
      const generatedImages = await generateImages(prompt, style, aspectRatio, numberOfImages);
      setImages(generatedImages);
    } catch (err: unknown) {
      // Handle errors from the API call
      console.error("Error generating images:", err);
      if (err instanceof Error) {
        setError(err.message || 'An unexpected error occurred. Please check your API key and try again.');
      } else {
        setError('An unexpected error occurred. Please check your API key and try again.');
      }
    } finally {
      // Stop loading regardless of success or failure
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-brand-blue text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main>
          <Controls onGenerate={handleGenerate} isLoading={isLoading} />
          
          {error && (
            <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg shadow-lg" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <ImageGrid images={images} isLoading={isLoading} />

          {!isLoading && images.length === 0 && !error && <ApiKeyInstructions />}
        </main>
      </div>
    </div>
  );
};

export default App;
