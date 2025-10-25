import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Post } from '../lib/supabase';
import PostCard from './PostCard';

interface PopularCarouselProps {
  posts: Post[];
}

const PopularCarousel = ({ posts }: PopularCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const postsPerView = 3;

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Calculate how many posts are visible
  const visiblePosts = posts.slice(currentIndex, currentIndex + postsPerView);

  const handleScrollLeft = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleScrollRight = () => {
    if (currentIndex < posts.length - postsPerView) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Loop back to the beginning
      setCurrentIndex(0);
    }
  };

  const canScrollLeft = currentIndex > 0;

  // Auto-slide functionality (disabled on mobile)
  useEffect(() => {
    if (posts.length <= postsPerView || isHovered || isMobile) return;

    const interval = setInterval(() => {
      handleScrollRight();
    }, 4000); // Auto-slide every 4 seconds

    return () => clearInterval(interval);
  }, [currentIndex, isHovered, isMobile, posts.length]);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section 
      className="mb-12"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Popular This Week</h2>
        
        {/* Navigation Arrows */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleScrollLeft}
            disabled={!canScrollLeft}
            className={`p-2 rounded-full bg-white border border-gray-200 shadow-sm transition-all ${
              canScrollLeft
                ? 'hover:bg-purple-600 hover:text-white hover:border-purple-600 cursor-pointer hover:scale-110'
                : 'opacity-30 cursor-not-allowed'
            }`}
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleScrollRight}
            className="p-2 rounded-full bg-white border border-gray-200 shadow-sm transition-all hover:bg-purple-600 hover:text-white hover:border-purple-600 cursor-pointer hover:scale-110"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Posts Grid with Smooth Transition */}
      <div className="relative overflow-hidden">
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-500 ease-in-out"
          style={{
            transform: `translateX(0)`,
          }}
        >
          {visiblePosts.map((post) => (
            <div key={post.id} className="animate-fadeIn">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCarousel;

