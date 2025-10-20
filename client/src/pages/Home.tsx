import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Post } from '../lib/supabase';
import PostCard from '../components/PostCard';
import AdSpace from '../components/AdSpace';
import Newsletter from '../components/Newsletter';

const Home = () => {
  const [featuredPosts, setFeaturedPosts] = useState<Post[]>([]);
  const [popularPosts, setPopularPosts] = useState<Post[]>([]);
  const [cryptoPosts, setCryptoPosts] = useState<Post[]>([]);
  const [financePosts, setFinancePosts] = useState<Post[]>([]);
  const [gamefiPosts, setGamefiPosts] = useState<Post[]>([]);
  const [techPosts, setTechPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data: featured } = await supabase
        .from('posts')
        .select('*')
        .eq('is_featured', true)
        .order('published_at', { ascending: false })
        .limit(4);

      const { data: popular } = await supabase
        .from('posts')
        .select('*')
        .eq('is_popular', true)
        .order('published_at', { ascending: false })
        .limit(3);

      const { data: crypto } = await supabase
        .from('posts')
        .select('*')
        .eq('category', 'Crypto')
        .order('published_at', { ascending: false })
        .limit(4);

      const { data: finance } = await supabase
        .from('posts')
        .select('*')
        .eq('category', 'Finance')
        .order('published_at', { ascending: false })
        .limit(4);

      const { data: gamefi } = await supabase
        .from('posts')
        .select('*')
        .eq('category', 'GameFi')
        .order('published_at', { ascending: false })
        .limit(4);

      const { data: tech } = await supabase
        .from('posts')
        .select('*')
        .eq('category', 'Tech')
        .order('published_at', { ascending: false })
        .limit(4);

      setFeaturedPosts(featured || []);
      setPopularPosts(popular || []);
      setCryptoPosts(crypto || []);
      setFinancePosts(finance || []);
      setGamefiPosts(gamefi || []);
      setTechPosts(tech || []);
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">BREAKING NEWS</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {featuredPosts[0] && <PostCard post={featuredPosts[0]} featured />}
          </div>

          <div className="space-y-4">
            {featuredPosts.slice(1, 4).map((post) => (
              <PostCard key={post.id} post={post} variant="small" />
            ))}
          </div>
        </div>
      </section>

      <AdSpace type="horizontal" className="mb-12" />

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular This Week</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Finance</h2>
          <Link to="/category/finance" className="text-sm font-medium text-purple-600 hover:text-purple-700">
            Read More
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {financePosts.map((post) => (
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cryptoPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
        <div className="lg:col-span-3">
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">GameFi</h2>
              <Link to="/category/gamefi" className="text-sm font-medium text-purple-600 hover:text-purple-700">
                Read More
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gamefiPosts.slice(0, 3).map((post) => (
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {techPosts.slice(0, 3).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <AdSpace type="vertical" />
        </div>
      </div>

      <Newsletter />
    </div>
  );
};

export default Home;
