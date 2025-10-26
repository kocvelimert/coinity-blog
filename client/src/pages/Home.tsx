import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Post } from '../lib/supabase';
import PostCard from '../components/PostCard';
import AdSpace from '../components/AdSpace';
import Newsletter from '../components/Newsletter';
import HeroSection from '../components/HeroSection';
import PopularCarousel from '../components/PopularCarousel';
import PartnersCarousel from '../components/PartnersCarousel';
import SEO from '../components/SEO';

const Home = () => {
  const [heroPosts, setHeroPosts] = useState<Post[]>([]);
  const [popularPosts, setPopularPosts] = useState<Post[]>([]);
  const [cryptoPosts, setCryptoPosts] = useState<Post[]>([]);
  const [financePosts, setFinancePosts] = useState<Post[]>([]);
  const [gamefiPosts, setGamefiPosts] = useState<Post[]>([]);
  const [techPosts, setTechPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const selectQuery = `
        *,
        editor:editor_id (
          id,
          name,
          profile_image_url
        )
      `;

      // Fetch featured posts from config
      const { data: heroConfig } = await supabase
        .from('featured_posts_config')
        .select('post_ids')
        .eq('section_type', 'homepage_hero')
        .is('category', null)
        .maybeSingle();

      const { data: popularConfig } = await supabase
        .from('featured_posts_config')
        .select('post_ids')
        .eq('section_type', 'homepage_popular')
        .is('category', null)
        .maybeSingle();

      // Fetch posts by IDs if config exists
      let hero: any[] = [];
      let popular: any[] = [];

      if (heroConfig?.post_ids && heroConfig.post_ids.length > 0) {
        const { data } = await supabase
          .from('posts')
          .select(selectQuery)
          .in('id', heroConfig.post_ids)
          .eq('status', 'published');
        
        // Sort posts according to the order in post_ids
        hero = heroConfig.post_ids
          .map((id: string) => (data as any)?.find((p: any) => p.id === id))
          .filter((p: any) => p !== undefined);
      } else {
        // Fallback to latest posts
        const { data } = await supabase
          .from('posts')
          .select(selectQuery)
          .eq('status', 'published')
          .order('published_at', { ascending: false })
          .limit(8);
        hero = (data as any) || [];
      }

      if (popularConfig?.post_ids && popularConfig.post_ids.length > 0) {
        const { data } = await supabase
          .from('posts')
          .select(selectQuery)
          .in('id', popularConfig.post_ids)
          .eq('status', 'published');
        
        popular = popularConfig.post_ids
          .map((id: string) => (data as any)?.find((p: any) => p.id === id))
          .filter((p: any) => p !== undefined);
      } else {
        // Fallback to popular posts
        const { data } = await supabase
          .from('posts')
          .select(selectQuery)
          .eq('status', 'published')
          .eq('is_popular', true)
          .order('published_at', { ascending: false })
          .limit(10);
        popular = (data as any) || [];
      }

      // Fetch category posts (not from config, just latest)
      const { data: crypto } = await supabase
        .from('posts')
        .select(selectQuery)
        .eq('status', 'published')
        .eq('category', 'Crypto')
        .order('published_at', { ascending: false })
        .limit(4);

      const { data: finance } = await supabase
        .from('posts')
        .select(selectQuery)
        .eq('status', 'published')
        .eq('category', 'Finance')
        .order('published_at', { ascending: false })
        .limit(4);

      const { data: gamefi } = await supabase
        .from('posts')
        .select(selectQuery)
        .eq('status', 'published')
        .eq('category', 'GameFi')
        .order('published_at', { ascending: false })
        .limit(4);

      const { data: tech } = await supabase
        .from('posts')
        .select(selectQuery)
        .eq('status', 'published')
        .eq('category', 'Tech')
        .order('published_at', { ascending: false })
        .limit(4);

      setHeroPosts(hero);
      setPopularPosts(popular);
      setCryptoPosts((crypto as any) || []);
      setFinancePosts((finance as any) || []);
      setGamefiPosts((gamefi as any) || []);
      setTechPosts((tech as any) || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Coinity - Crypto, Web3 & Blockchain News"
        description="Stay updated with the latest crypto, Web3, blockchain, GameFi, and DeFi news. Expert insights on cryptocurrency, finance, and technology trends."
        keywords="crypto news, blockchain, Web3, cryptocurrency, DeFi, GameFi, Bitcoin, Ethereum, finance, technology"
        url={import.meta.env.VITE_BASE_URL}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section with 8 posts */}
        {heroPosts.length > 0 && <HeroSection posts={heroPosts} />}

      <AdSpace type="horizontal" className="mb-12" />

      {/* Popular Posts Carousel */}
      {popularPosts.length > 0 && <PopularCarousel posts={popularPosts} />}

      {/* Finance and Crypto sections with vertical ad */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
        <div className="lg:col-span-3">
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Finance</h2>
              <Link to="/category/finance" className="text-sm font-medium text-purple-600 hover:text-purple-700">
                Read More
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {financePosts.slice(0, isMobile ? 2 : 4).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>

          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Crypto</h2>
              <Link to="/category/crypto" className="text-sm font-medium text-purple-600 hover:text-purple-700">
                Read More
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {cryptoPosts.slice(0, isMobile ? 2 : 4).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-20">
            <AdSpace type="vertical" />
          </div>
        </div>
      </div>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">GameFi</h2>
          <Link to="/category/gamefi" className="text-sm font-medium text-purple-600 hover:text-purple-700">
            Read More
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {gamefiPosts.slice(0, isMobile ? 2 : 4).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Tech</h2>
          <Link to="/category/tech" className="text-sm font-medium text-purple-600 hover:text-purple-700">
            Read More
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {techPosts.slice(0, isMobile ? 2 : 4).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <AdSpace type="horizontal" slot="secondary" className="mb-12" />

      <PartnersCarousel />

      <Newsletter />
      </div>
    </>
  );
};

export default Home;
