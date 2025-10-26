import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase, Post } from '../lib/supabase';
import PostCard from '../components/PostCard';
import AdSpace from '../components/AdSpace';
import PartnersCarousel from '../components/PartnersCarousel';
import SEO from '../components/SEO';

const Tag = () => {
  const { tag } = useParams<{ tag: string }>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTagPosts();
  }, [tag]);

  const fetchTagPosts = async () => {
    if (!tag) return;

    setLoading(true);
    try {
      // Convert URL slug to search term (keep lowercase to match database)
      const searchTag = tag.replace(/-/g, ' ').toLowerCase();

      // Fetch posts that contain this tag
      const { data } = await supabase
        .from('posts')
        .select(`
          *,
          editor:editor_id (
            id,
            name,
            profile_image_url
          )
        `)
        .eq('status', 'published')
        .contains('tags', [searchTag])
        .order('published_at', { ascending: false });

      setPosts((data as any) || []);
    } catch (error) {
      console.error('Error fetching tag posts:', error);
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

  // Convert tag slug to display name
  const tagDisplayName = tag
    ?.split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <>
      <SEO 
        title={`${tagDisplayName} - Articles | Coinity`}
        description={`Explore articles tagged with "${tagDisplayName}" on Coinity. Latest crypto, Web3, and blockchain news.`}
        keywords={`${tagDisplayName}, crypto news, blockchain, Web3, cryptocurrency`}
        url={`${import.meta.env.VITE_BASE_URL}/tag/${tag}`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            All posts with <span className="text-purple-600">#{tagDisplayName}</span>
          </h1>
        <p className="text-gray-600">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
        </p>
      </div>

      <AdSpace type="horizontal" className="mb-12" />

      <section>
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No posts found with this tag.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <AdSpace type="vertical" />
              </div>
            </div>
          </div>
        )}
      </section>

      <PartnersCarousel />
      </div>
    </>
  );
};

export default Tag;

