import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase, Post } from '../lib/supabase';
import PostCard from '../components/PostCard';
import AdSpace from '../components/AdSpace';

const Category = () => {
  const { category } = useParams<{ category: string }>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [featuredPost, setFeaturedPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategoryPosts();
  }, [category]);

  const fetchCategoryPosts = async () => {
    if (!category) return;

    setLoading(true);
    try {
      const categoryName = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

      const { data } = await supabase
        .from('posts')
        .select('*')
        .eq('category', categoryName)
        .order('published_at', { ascending: false });

      if (data && data.length > 0) {
        setFeaturedPost(data[0]);
        setPosts(data.slice(1));
      } else {
        setFeaturedPost(null);
        setPosts([]);
      }
    } catch (error) {
      console.error('Error fetching category posts:', error);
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

  const categoryName = category?.charAt(0).toUpperCase() + category?.slice(1).toLowerCase();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{categoryName}</h1>
        <p className="text-gray-600">
          Latest news and insights about {categoryName.toLowerCase()}
        </p>
      </div>

      {featuredPost && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">BREAKING NEWS</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <PostCard post={featuredPost} featured />
            </div>
            <div className="lg:col-span-1">
              <AdSpace type="square" />
            </div>
          </div>
        </section>
      )}

      <AdSpace type="horizontal" className="mb-12" />

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">All {categoryName} Posts</h2>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No posts found in this category.</p>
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
              <div className="sticky top-20 space-y-6">
                <AdSpace type="square" />
                <AdSpace type="square" />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Category;
