import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Post } from '../lib/supabase';

interface CategoryHeroProps {
  category: string;
  posts: Post[];
}

const CategoryHero = ({ category, posts }: CategoryHeroProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Show 1 post at a time
  const visiblePosts = posts.slice(currentIndex, currentIndex + 1);
  const currentPost = visiblePosts[0];

  const handleLeft = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      // Loop to last post
      setCurrentIndex(posts.length - 1);
    }
  };

  const handleRight = () => {
    if (currentIndex < posts.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Loop to first post
      setCurrentIndex(0);
    }
  };

  // Auto-slide functionality
  useEffect(() => {
    if (posts.length <= 1 || isHovered) return;

    const interval = setInterval(() => {
      handleRight();
    }, 4000); // Auto-slide every 6 seconds

    return () => clearInterval(interval);
  }, [currentIndex, isHovered, posts.length]);

  // Touch handlers for swipe
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      handleRight();
    }
    if (touchStart - touchEnd < -75) {
      handleLeft();
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (!posts.length) {
    return null;
  }

  return (
    <section 
      className="mb-12"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Minimal Title Section */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 uppercase tracking-tight">
          {category}
        </h1>
      </div>

      {/* Carousel Section */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Featured {category} Posts</h2>
        
        {/* Navigation Arrows */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleLeft}
            className="p-2 rounded-full bg-white border border-gray-200 shadow-sm transition-all hover:bg-purple-600 hover:text-white hover:border-purple-600 cursor-pointer hover:scale-110"
            aria-label="Previous post"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleRight}
            className="p-2 rounded-full bg-white border border-gray-200 shadow-sm transition-all hover:bg-purple-600 hover:text-white hover:border-purple-600 cursor-pointer hover:scale-110"
            aria-label="Next post"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Carousel Card */}
      <div 
        className="relative overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {currentPost && (
          <Link to={`/post/${currentPost.slug}`} className="group block">
            <article className="relative h-[550px] rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 animate-slideIn">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                {currentPost.image_url ? (
                  <img
                    src={currentPost.image_url}
                    alt={currentPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900" />
                )}
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8">
                {/* Category Badge */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-bold text-white bg-purple-600 rounded-full uppercase tracking-wide">
                    {currentPost.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight group-hover:text-purple-300 transition-colors">
                  {currentPost.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-200 text-base mb-4 line-clamp-2 leading-relaxed max-w-4xl">
                  {currentPost.excerpt}
                </p>

                {/* Meta Information and Read More Button */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-300 space-x-3">
                    <span className="font-medium">{currentPost.editor?.name}</span>
                    <span>•</span>
                    <span>{formatDate(currentPost.published_at)}</span>
                    
                  </div>

                  {/* Read More Button */}
                  <button className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl whitespace-nowrap">
                    READ MORE
                  </button>
                </div>
              </div>
            </article>
          </Link>
        )}
      </div>
    </section>
  );
};

export default CategoryHero;

