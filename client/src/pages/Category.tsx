import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase, Post } from '../lib/supabase';
import PostCard from '../components/PostCard';
import AdSpace from '../components/AdSpace';
import CategoryHero from '../components/CategoryHero';
import PartnersCarousel from '../components/PartnersCarousel';
import SEO from '../components/SEO';

const Category = () => {
  const { category } = useParams<{ category: string }>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [heroPosts, setHeroPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Valid categories
  const validCategories = ['crypto', 'finance', 'gamefi', 'tech'];

  useEffect(() => {
    // Validate category before fetching
    if (category && validCategories.includes(category.toLowerCase())) {
      fetchCategoryPosts();
    } else {
      setError('Invalid category');
      setLoading(false);
    }
  }, [category]);

  const fetchCategoryPosts = async () => {
    if (!category) return;

    setLoading(true);
    setError(null);
    try {
      // Handle GameFi special case, otherwise capitalize first letter
      let categoryName;
      if (category.toLowerCase() === 'gamefi') {
        categoryName = 'GameFi';
      } else {
        categoryName = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
      }

      const selectQuery = `
        *,
        editor:editor_id (
          id,
          name,
          profile_image_url
        )
      `;

      // Fetch featured hero posts from config
      const { data: heroConfig } = await supabase
        .from('featured_posts_config')
        .select('post_ids')
        .eq('section_type', 'category_hero')
        .eq('category', categoryName)
        .maybeSingle();

      let heroPostsData: any[] = [];

      if (heroConfig?.post_ids && heroConfig.post_ids.length > 0) {
        // Fetch featured posts by IDs
        const { data } = await supabase
          .from('posts')
          .select(selectQuery)
          .in('id', heroConfig.post_ids)
          .eq('status', 'published');
        
        // Sort posts according to the order in post_ids
        heroPostsData = heroConfig.post_ids
          .map((id: string) => (data as any)?.find((p: any) => p.id === id))
          .filter((p: any) => p !== undefined);
      } else {
        // Fallback: fetch latest 5 posts
        const { data } = await supabase
          .from('posts')
          .select(selectQuery)
          .eq('status', 'published')
          .eq('category', categoryName)
          .order('published_at', { ascending: false })
          .limit(5);
        heroPostsData = (data as any) || [];
      }

      // Fetch all category posts for main section
      const { data: allPosts } = await supabase
        .from('posts')
        .select(selectQuery)
        .eq('status', 'published')
        .eq('category', categoryName)
        .order('published_at', { ascending: false });

      setHeroPosts(heroPostsData);
      setPosts((allPosts as any) || []);
    } catch (error) {
      console.error('Error fetching category posts:', error);
      setError('Failed to load posts. Please try again.');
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

  // Handle invalid category
  if (error === 'Invalid category') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <p className="text-gray-600 mb-8">
            The category "{category}" doesn't exist. Please choose from our available categories.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {validCategories.map((cat) => (
              <a
                key={cat}
                href={`/category/${cat}`}
                className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors capitalize"
              >
                {cat === 'gamefi' ? 'GameFi' : cat}
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Handle fetch error
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h1>
          <p className="text-gray-600 mb-8">{error}</p>
          <button
            onClick={() => fetchCategoryPosts()}
            className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Handle GameFi special case for display, otherwise capitalize first letter
  let categoryName;
  if (category?.toLowerCase() === 'gamefi') {
    categoryName = 'GameFi';
  } else {
    categoryName = category?.charAt(0).toUpperCase() + category?.slice(1).toLowerCase();
  }

  const getCategoryMeta = (cat: string) => {
    const meta = {
      Crypto: {
        title: `Crypto News - ${cat} | Coinity`,
        description: `Latest cryptocurrency news, Bitcoin updates, Ethereum insights, and blockchain technology. Stay informed about the crypto market trends and digital assets.`,
        keywords: `crypto news, cryptocurrency, Bitcoin, Ethereum, blockchain, ${cat}`,
      },
      Finance: {
        title: `Finance News - ${cat} | Coinity`,
        description: `Expert financial insights, DeFi updates, investment strategies, and market analysis. Your source for finance and Web3 economy news.`,
        keywords: `finance news, DeFi, investment, financial technology, ${cat}`,
      },
      GameFi: {
        title: `GameFi News - ${cat} | Coinity`,
        description: `Discover the latest in blockchain gaming, play-to-earn games, NFT gaming, and metaverse updates. Your GameFi news hub.`,
        keywords: `GameFi, blockchain games, play-to-earn, NFT gaming, metaverse, ${cat}`,
      },
      Tech: {
        title: `Tech News - ${cat} | Coinity`,
        description: `Stay updated with Web3 technology, AI innovations, blockchain development, and cutting-edge tech trends shaping the digital future.`,
        keywords: `technology news, Web3, AI, blockchain tech, innovation, ${cat}`,
      },
    };
    return meta[cat as keyof typeof meta] || meta.Crypto;
  };

  const categoryMeta = categoryName ? getCategoryMeta(categoryName) : getCategoryMeta('Crypto');

  return (
    <>
      <SEO 
        title={categoryMeta.title}
        description={categoryMeta.description}
        keywords={categoryMeta.keywords}
        url={`${import.meta.env.VITE_BASE_URL}/category/${category}`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Hero with Carousel */}
        {heroPosts.length > 0 && categoryName && (
          <CategoryHero category={categoryName} posts={heroPosts} />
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

export default Category;
