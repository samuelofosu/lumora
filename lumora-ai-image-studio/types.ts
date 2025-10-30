
// Represents a single generated image with its data and original prompt
export interface GeneratedImage {
  id: string;
  src: string; // Base64 data URL
  prompt: string;
}

// Enum for the different image styles available
export enum ImageStyle {
  Photorealistic = "photorealistic",
  Anime = "anime",
  Fantasy = "fantasy",
  Cyberpunk = "cyberpunk",
  Watercolor = "watercolor",
  Minimalist = "minimalist",
}

// Enum for the different aspect ratios available
export enum AspectRatio {
  Square = "1:1",
  Landscape = "16:9",
  Portrait = "9:16",
  Wide = "4:3",
  Tall = "3:4"
}
