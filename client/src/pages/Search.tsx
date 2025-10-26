import { useEffect, useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { supabase, Post } from '../lib/supabase';
import PostCard from '../components/PostCard';
import AdSpace from '../components/AdSpace';
import SEO from '../components/SEO';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (query.trim().length > 0) {
        performSearch();
      } else {
        setResults([]);
        setSearched(false);
      }
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [query]);

  const performSearch = async () => {
    setLoading(true);
    setSearched(true);

    try {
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
        .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`)
        .order('published_at', { ascending: false });

      setResults((data as any) || []);
    } catch (error) {
      console.error('Error searching posts:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO 
        title="Search Articles | Coinity"
        description="Search for crypto, Web3, blockchain, GameFi, and technology articles. Find the latest news and insights on Coinity."
        keywords="search crypto news, blockchain articles, Web3 search, cryptocurrency search"
        url={`${import.meta.env.VITE_BASE_URL}/search`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Search Articles</h1>

        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for articles, topics, or keywords..."
            className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
            autoFocus
          />
        </div>

        {query && (
          <p className="text-sm text-gray-600 mt-4 text-center">
            {loading ? 'Searching...' : `${results.length} result${results.length !== 1 ? 's' : ''} found`}
          </p>
        )}
      </div>

      <AdSpace type="horizontal" className="mb-12" />

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      ) : searched && query ? (
        results.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((post) => (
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
        ) : (
          <div className="text-center py-16">
            <SearchIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600">
              Try adjusting your search terms or browse our categories
            </p>
          </div>
        )
      ) : (
        <div className="text-center py-16">
          <SearchIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Start searching</h3>
          <p className="text-gray-600">
            Enter keywords to find articles about crypto, Web3, and blockchain
          </p>
        </div>
      )}
      </div>
    </>
  );
};

export default Search;
