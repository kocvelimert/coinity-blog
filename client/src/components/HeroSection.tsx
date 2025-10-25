import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Post } from '../lib/supabase';

interface HeroSectionProps {
  posts: Post[];
}

const HeroSection = ({ posts }: HeroSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [rotationOffset, setRotationOffset] = useState(0);
  const [isArrowHovered, setIsArrowHovered] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-rotate the entire posts array every 4 seconds (desktop only)
  useEffect(() => {
    if (isMobile || posts.length <= 1 || isArrowHovered) return;

    const interval = setInterval(() => {
      setRotationOffset((prev) => (prev + 1) % posts.length);
      // Reset the side carousel index when rotation happens
      setCurrentIndex(0);
    }, 4000);

    return () => clearInterval(interval);
  }, [rotationOffset, isMobile, isArrowHovered, posts.length]);

  // Create rotated posts array based on rotation offset
  const rotatedPosts = [...posts.slice(rotationOffset), ...posts.slice(0, rotationOffset)];
  
  // Main featured post (always the first one of rotated array)
  const mainPost = rotatedPosts[0];
  
  // Side posts (remaining posts after main, show 3 at a time)
  const sidePosts = rotatedPosts.slice(1);
  
  // Current visible posts on the right side (desktop)
  const visibleSidePosts = sidePosts.slice(currentIndex, currentIndex + 3);

  // Desktop navigation
  const handleScrollUp = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleScrollDown = () => {
    if (currentIndex < sidePosts.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const canScrollUp = currentIndex > 0;
  const canScrollDown = currentIndex < sidePosts.length - 3;

  // Mobile navigation with infinite loop
  const handleMobileLeft = () => {
    if (mobileIndex > 0) {
      setMobileIndex(mobileIndex - 1);
    } else {
      // Loop to last post
      setMobileIndex(posts.length - 1);
    }
  };

  const handleMobileRight = () => {
    if (mobileIndex < posts.length - 1) {
      setMobileIndex(mobileIndex + 1);
    } else {
      // Loop to first post
      setMobileIndex(0);
    }
  };

  // Touch handlers for mobile swipe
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
      // Swiped left
      handleMobileRight();
    }

    if (touchStart - touchEnd < -75) {
      // Swiped right
      handleMobileLeft();
    }
  };

  if (!mainPost) {
    return null;
  }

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

  // Auto-slide for mobile view
  useEffect(() => {
    if (!isMobile || posts.length <= 1) return;

    const interval = setInterval(() => {
      handleMobileRight();
    }, 4000);

    return () => clearInterval(interval);
  }, [mobileIndex, isMobile, posts.length]);

  // Mobile Carousel View (uses original posts array, not rotated)
  if (isMobile) {
    const currentMobilePost = posts[mobileIndex];
    
    return (
      <section className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-tight">
            Breaking News
          </h2>
          
          {/* Mobile Navigation Arrows */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleMobileLeft}
              className="p-2 rounded-full bg-white border border-gray-200 shadow-sm transition-all hover:bg-purple-600 hover:text-white hover:border-purple-600 cursor-pointer"
              aria-label="Previous post"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button
              onClick={handleMobileRight}
              className="p-2 rounded-full bg-white border border-gray-200 shadow-sm transition-all hover:bg-purple-600 hover:text-white hover:border-purple-600 cursor-pointer"
              aria-label="Next post"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Carousel Card */}
        <div 
          className="relative overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <Link to={`/post/${currentMobilePost.slug}`} className="group block">
            <article className="relative h-[500px] rounded-xl overflow-hidden shadow-xl animate-slideIn">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                {currentMobilePost.image_url ? (
                  <img
                    src={currentMobilePost.image_url}
                    alt={currentMobilePost.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900" />
                )}
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6">
                {/* Category Badge */}
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 text-xs font-bold text-white bg-purple-600 rounded-full uppercase tracking-wide">
                    {currentMobilePost.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                  {currentMobilePost.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-200 text-sm mb-3 line-clamp-2 leading-relaxed">
                  {currentMobilePost.excerpt}
                </p>

                {/* Meta Information */}
                <div className="flex items-center text-xs text-gray-300 space-x-2">
                  <span className="font-medium">{currentMobilePost.editor?.name || 'Anonymous'}</span>
                  <span>•</span>
                  <span>{formatDate(currentMobilePost.published_at)}</span>
                </div>
              </div>
            </article>
          </Link>
        </div>
      </section>
    );
  }

  // Desktop View
  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 uppercase tracking-tight">
        Breaking News
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Featured Post - Left Side */}
        <div className="lg:col-span-8">
          <Link to={`/post/${mainPost.slug}`} className="group block">
            <article className="relative h-[520px] rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                {mainPost.image_url ? (
                  <img
                    src={mainPost.image_url}
                    alt={mainPost.title}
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
                    {mainPost.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight group-hover:text-purple-300 transition-colors">
                  {mainPost.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-200 text-base mb-4 line-clamp-2 leading-relaxed">
                  {mainPost.excerpt}
                </p>

                {/* Meta Information */}
                <div className="flex items-center text-sm text-gray-300 space-x-3">
                  <span className="font-medium">{mainPost.editor?.name || 'Anonymous'}</span>
                  <span>•</span>
                  <span>{formatDate(mainPost.published_at)}</span>
                </div>
              </div>
            </article>
          </Link>
        </div>

        {/* Side Posts - Right Side with Arrows */}
        <div className="lg:col-span-4 flex flex-col">
          {/* Scroll Up Button */}
          <div className="flex justify-center mb-3">
            <button
              onClick={handleScrollUp}
              disabled={!canScrollUp}
              onMouseEnter={() => setIsArrowHovered(true)}
              onMouseLeave={() => setIsArrowHovered(false)}
              className={`p-2.5 rounded-full bg-white shadow-md border border-gray-200 transition-all ${
                canScrollUp 
                  ? 'hover:bg-purple-600 hover:text-white hover:border-purple-600 cursor-pointer hover:scale-110' 
                  : 'opacity-30 cursor-not-allowed'
              }`}
              aria-label="Scroll up"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
          </div>

          {/* Posts Container */}
          <div className="space-y-4 flex-1">
            {visibleSidePosts.map((post) => (
              <Link
                key={post.id}
                to={`/post/${post.slug}`}
                className="group block"
              >
                <article className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="flex h-32">
                    {/* Thumbnail */}
                    <div className="w-40 flex-shrink-0 relative overflow-hidden">
                      {post.image_url ? (
                        <img
                          src={post.image_url}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 py-3 px-4 flex flex-col justify-between">
                      <div>
                        {/* Category Badge */}
                        <span className="inline-block px-2 py-0.5 text-xs font-semibold text-purple-600 bg-purple-100 rounded uppercase tracking-wide mb-1.5">
                          {post.category}
                        </span>
                        
                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-3 leading-snug mb-2">
                          {post.title}
                        </h3>
                      </div>
                      
                      <div className="flex items-center text-xs text-gray-500 space-x-2">
                        <span className="font-medium">{post.editor?.name || 'Anonymous'}</span>
                        <span>•</span>
                        <span>{formatDate(post.published_at)}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Scroll Down Button */}
          <div className="flex justify-center mt-3">
            <button
              onClick={handleScrollDown}
              disabled={!canScrollDown}
              onMouseEnter={() => setIsArrowHovered(true)}
              onMouseLeave={() => setIsArrowHovered(false)}
              className={`p-2.5 rounded-full bg-white shadow-md border border-gray-200 transition-all ${
                canScrollDown 
                  ? 'hover:bg-purple-600 hover:text-white hover:border-purple-600 cursor-pointer hover:scale-110' 
                  : 'opacity-30 cursor-not-allowed'
              }`}
              aria-label="Scroll down"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

