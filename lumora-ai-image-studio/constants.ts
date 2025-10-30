
import { ImageStyle, AspectRatio } from './types';

// Options for the style dropdown, mapping enum values to user-friendly names
export const STYLE_OPTIONS = [
  { value: ImageStyle.Photorealistic, label: 'Photorealistic' },
  { value: ImageStyle.Anime, label: 'Anime' },
  { value: ImageStyle.Fantasy, label: 'Fantasy' },
  { value: ImageStyle.Cyberpunk, label: 'Cyberpunk' },
  { value: ImageStyle.Watercolor, label: 'Watercolor' },
  { value: ImageStyle.Minimalist, label: 'Minimalist' },
];

// Options for the aspect ratio dropdown
export const ASPECT_RATIO_OPTIONS = [
  { value: AspectRatio.Square, label: 'Square (1:1)' },
  { value: AspectRatio.Landscape, label: 'Landscape (16:9)' },
  { value: AspectRatio.Portrait, label: 'Portrait (9:16)' },
  { value: AspectRatio.Wide, label: 'Wide (4:3)' },
  { value: AspectRatio.Tall, label: 'Tall (3:4)' },
];

// Options for the number of images dropdown
export const IMAGE_COUNT_OPTIONS = [1, 2, 3, 4];
