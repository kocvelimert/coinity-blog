import { useState } from 'react';
import { GripVertical, Trash2, Youtube } from 'lucide-react';

interface YouTubeBlockProps {
  url: string;
  onChange: (url: string) => void;
  onDelete: () => void;
  dragHandleProps?: any;
}

const YouTubeBlock = ({ url, onChange, onDelete, dragHandleProps }: YouTubeBlockProps) => {
  const [inputUrl, setInputUrl] = useState(url);

  const extractVideoId = (url: string): string | null => {
    if (!url) return null;

    // Handle various YouTube URL formats
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/ // Direct video ID
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }

    return null;
  };

  const videoId = extractVideoId(inputUrl);
  const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : null;

  const handleUrlChange = (newUrl: string) => {
    setInputUrl(newUrl);
    onChange(newUrl);
  };

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2">
          <div {...dragHandleProps} className="cursor-grab active:cursor-grabbing">
            <GripVertical className="w-5 h-5 text-gray-400" />
          </div>
          <Youtube className="w-5 h-5 text-red-500" />
          <span className="text-sm font-medium text-gray-600">YouTube Video</span>
        </div>
        <button
          type="button"
          onClick={onDelete}
          className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* URL Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            YouTube URL or Video ID
          </label>
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            Paste YouTube URL or video ID
          </p>
        </div>

        {/* Preview */}
        {embedUrl ? (
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              src={embedUrl}
              title="YouTube video preview"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full rounded-lg border border-gray-300"
            />
          </div>
        ) : inputUrl ? (
          <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-300">
            <div className="text-center">
              <Youtube className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Invalid YouTube URL</p>
            </div>
          </div>
        ) : (
          <div className="w-full h-48 bg-gray-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
            <div className="text-center">
              <Youtube className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-400">Enter YouTube URL to preview</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default YouTubeBlock;

