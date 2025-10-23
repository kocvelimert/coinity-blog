import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface Block {
  id: string;
  type: 'paragraph' | 'image' | 'youtube';
  content: any;
}

interface BlockRendererProps {
  blocks: Block[];
}

const ImageGalleryBlock = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (images.length === 1) {
    return (
      <div className="w-full">
        <img
          src={images[0]}
          alt="Content image"
          className="w-full rounded-xl"
        />
      </div>
    );
  }

  return (
    <div className="w-full relative group">
      <div className="relative w-full rounded-xl overflow-hidden bg-gray-100">
        <img
          src={images[currentIndex]}
          alt={`Image ${currentIndex + 1} of ${images.length}`}
          className="w-full h-auto"
        />

        {/* Navigation buttons */}
        <button
          onClick={goToPrevious}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Image counter */}
        <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Dots indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-white w-6'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const YouTubeBlock = ({ url }: { url: string }) => {
  if (!url) return null;

  const extractVideoId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }
    return null;
  };

  const videoId = extractVideoId(url);
  if (!videoId) return null;

  return (
    <div className="w-full">
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full rounded-xl"
        />
      </div>
    </div>
  );
};

const BlockRenderer = ({ blocks }: BlockRendererProps) => {
  if (!blocks || blocks.length === 0) {
    return <p className="text-gray-600">No content available.</p>;
  }

  // Ensure blocks is an array
  const blocksArray = Array.isArray(blocks) ? blocks : [blocks];

  return (
    <div className="space-y-6">
      {blocksArray.map((block, index) => {
        if (!block || !block.type) {
          console.warn('Invalid block at index:', index, block);
          return null;
        }

        try {
          switch (block.type) {
            case 'paragraph':
              return (
                <div
                  key={block.id || `paragraph-${index}`}
                  className="post-content w-full"
                  dangerouslySetInnerHTML={{ __html: block.content || '' }}
                />
              );

            case 'image':
              return (
                <div key={block.id || `image-${index}`} className="w-full">
                  <ImageGalleryBlock
                    images={Array.isArray(block.content) ? block.content : []}
                  />
                </div>
              );

            case 'youtube':
              return (
                <div key={block.id || `youtube-${index}`} className="w-full">
                  <YouTubeBlock
                    url={block.content || ''}
                  />
                </div>
              );

            default:
              console.warn('Unknown block type:', block.type);
              return null;
          }
        } catch (error) {
          console.error('Error rendering block:', block, error);
          return null;
        }
      })}
    </div>
  );
};

export default BlockRenderer;

