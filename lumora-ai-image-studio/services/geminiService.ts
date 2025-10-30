
import { GoogleGenAI } from "@google/genai";
import type { GeneratedImage, ImageStyle, AspectRatio } from '../types';

/**
 * Generates images using the Gemini API (Imagen model).
 *
 * @param prompt - The user's text prompt.
 * @param style - The selected image style.
 * @param aspectRatio - The desired aspect ratio for the images.
 * @param numberOfImages - The number of images to generate.
 * @returns A promise that resolves to an array of GeneratedImage objects.
 */
export const generateImages = async (
  prompt: string,
  style: ImageStyle,
  aspectRatio: AspectRatio,
  numberOfImages: number
): Promise<GeneratedImage[]> => {
  // Check if the API key is available. If not, throw a clear error.
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not found. Please follow the setup instructions.");
  }

  // Initialize the GoogleGenAI client with the API key from environment variables.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Construct a more descriptive prompt by combining the user's prompt with the selected style.
  const fullPrompt = `A ${style} image of: ${prompt}`;

  try {
    // Call the Gemini API to generate images.
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: fullPrompt,
      config: {
        numberOfImages: numberOfImages,
        outputMimeType: 'image/jpeg',
        aspectRatio: aspectRatio,
      },
    });

    // Check if the response contains generated images.
    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("The API did not return any images.");
    }
    
    // Map the API response to our custom GeneratedImage format.
    const generatedImages = response.generatedImages.map((img) => {
      // The image data is returned as a base64 encoded string.
      const base64ImageBytes: string = img.image.imageBytes;
      // We prepend the data URI scheme to make it usable in an <img> tag.
      const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
      
      return {
        id: new Date().getTime().toString() + Math.random().toString(), // Simple unique ID
        src: imageUrl,
        prompt: fullPrompt, // Include the full prompt for the "Copy Prompt" feature
      };
    });

    return generatedImages;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Re-throw a more user-friendly error message.
    throw new Error("Failed to generate images. The API returned an error. Check the console for details.");
  }
};
