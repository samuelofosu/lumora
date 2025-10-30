
import React from 'react';
import type { GeneratedImage } from '../types';
import ImageCard from './ImageCard';
import Loader from './Loader';

interface ImageGridProps {
  images: GeneratedImage[];
  isLoading: boolean;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, isLoading }) => {
  // Determine the number of loaders to show, defaults to 4
  const loaderCount = 4;

  return (
    <div className="mt-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading &&
          Array.from({ length: loaderCount }).map((_, index) => <Loader key={index} />)
        }
        {!isLoading &&
          images.map((image) => <ImageCard key={image.id} image={image} />)
        }
      </div>
    </div>
  );
};

export default ImageGrid;
