import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { supabase, Post } from '../lib/supabase';
import PostCard from '../components/PostCard';
import AdSpace from '../components/AdSpace';
import PartnersCarousel from '../components/PartnersCarousel';
import Newsletter from '../components/Newsletter';
import BlockRenderer from '../components/BlockRenderer';
import SEO from '../components/SEO';

const PostDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchPost();
    }
  }, [slug]);

  const fetchPost = async () => {
    if (!slug) return;

    setLoading(true);
    try {
      const { data: postData } = await supabase
        .from('posts')
        .select(`
          *,
          editor:editor_id (
            id,
            name,
            profile_image_url
          )
        `)
        .eq('slug', slug)
        .eq('status', 'published')
        .maybeSingle();

      if (postData) {
        setPost(postData as any);

        const { data: related } = await supabase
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
          .eq('category', postData.category)
          .neq('id', postData.id)
          .order('published_at', { ascending: false })
          .limit(3);

        setRelatedPosts((related as any) || []);
      }
    } catch (error) {
      console.error('Error fetching post:', error);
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

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Post Not Found</h1>
        <p className="text-gray-600 mb-8">The post you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(post.published_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <>
      <SEO 
        title={`${post.title} | Coinity`}
        description={post.excerpt || `Read about ${post.title} on Coinity - your source for crypto and Web3 news.`}
        keywords={`${post.category}, ${post.tags?.join(', ')}, crypto news, blockchain`}
        image={post.image_url || '/logo.png'}
        url={`${import.meta.env.VITE_BASE_URL}/post/${post.slug}`}
        type="article"
        article={{
          publishedTime: post.published_at,
          author: post.editor?.name || 'Coinity',
          tags: post.tags || [],
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-purple-600 font-medium mb-6 transition-colors"
        >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <article className="lg:col-span-3">
          <div className="mb-6">
            <Link
              to={`/category/${post.category.toLowerCase()}`}
              className="inline-block text-sm font-semibold text-purple-600 hover:text-purple-700 uppercase tracking-wide mb-4"
            >
              {post.category}
            </Link>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 pb-6 border-b border-gray-200">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                <span>{post.editor?.name || 'Anonymous'}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{formattedDate}</span>
              </div>
            </div>
          </div>

          <div className="h-96 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl overflow-hidden mb-8">
            {post.image_url && (
              <img
                src={post.image_url}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <AdSpace type="horizontal" className="mb-8" />

          <BlockRenderer blocks={(() => {
            try {
              return typeof post.content === 'string' ? JSON.parse(post.content) : post.content;
            } catch {
              // Fallback for old string content
              return [{
                id: 'legacy',
                type: 'paragraph',
                content: post.content
              }];
            }
          })()} />

          <AdSpace type="horizontal" slot="secondary" className="my-8" />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <span className="text-sm font-semibold text-gray-700">Tags:</span>
              {post.tags.map((tag) => {
                // Display tag with capitalized first letter
                const displayTag = tag.split(' ').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ');
                
                return (
                  <Link
                    key={tag}
                    to={`/tag/${tag.replace(/\s+/g, '-')}`}
                    className="inline-flex items-center px-3 py-1.5 bg-gray-100 hover:bg-purple-100 text-gray-700 hover:text-purple-600 text-sm font-medium rounded-full transition-colors"
                  >
                    #{displayTag}
                  </Link>
                );
              })}
            </div>
          )}

          <div className="border-t border-gray-200 pt-8 mt-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {post.editor?.profile_image_url ? (
                  <img
                    src={post.editor.profile_image_url}
                    alt={post.editor.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {post.editor?.name?.charAt(0) || 'A'}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-gray-900">{post.editor?.name || 'Anonymous'}</p>
                  <p className="text-sm text-gray-600">Editor</p>
                </div>
              </div>
            </div>
          </div>
        </article>

        <aside className="lg:col-span-1">
          <div className="sticky top-20 space-y-6">
            {relatedPosts.length > 0 && (
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <PostCard key={relatedPost.id} post={relatedPost} variant="small" />
                  ))}
                </div>
              </div>
            )}

            <AdSpace type="vertical" />
          </div>
        </aside>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Newsletter />
      </div>

      <PartnersCarousel />
      </div>
    </>
  );
};

export default PostDetail;
