import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { Post } from '../lib/supabase';

interface PostCardProps {
  post: Post;
  featured?: boolean;
  variant?: 'default' | 'small' | 'horizontal';
}

const PostCard = ({ post, featured = false, variant = 'default' }: PostCardProps) => {
  const formattedDate = new Date(post.published_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  if (variant === 'small') {
    return (
      <Link to={`/post/${post.slug}`} className="group block">
        <article className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>
          <div className="flex items-center text-xs text-gray-500 space-x-2">
            <span>{formattedDate}</span>
            <span>•</span>
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {post.read_time} min
            </span>
          </div>
        </article>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link to={`/post/${post.slug}`} className="group block">
        <article className="flex gap-4">
          <div className="flex-shrink-0 w-32 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden">
            {post.image_url && (
              <img
                src={post.image_url}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2 mb-2 leading-snug">
              {post.title}
            </h3>
            <div className="flex items-center text-xs text-gray-500 space-x-2">
              <span>{post.author}</span>
              <span>•</span>
              <span>{formattedDate}</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link to={`/post/${post.slug}`} className="group block">
      <article className="space-y-3">
        <div className={`${featured ? 'h-80' : 'h-48'} bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden`}>
          {post.image_url && (
            <img
              src={post.image_url}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
              {post.category}
            </span>
          </div>

          <h3 className={`${featured ? 'text-2xl' : 'text-lg'} font-bold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2 leading-snug`}>
            {post.title}
          </h3>

          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex items-center text-xs text-gray-500 space-x-2">
            <span>{post.author}</span>
            <span>•</span>
            <span>{formattedDate}</span>
            <span>•</span>
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {post.read_time} min
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default PostCard;
