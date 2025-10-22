import { useEffect, useState } from 'react';
import { supabase, Post, FeaturedPostsConfig } from '../lib/supabase';
import { Save, Check } from 'lucide-react';

type SectionType = 'homepage_hero' | 'homepage_popular' | 'category_hero';

interface Section {
  type: SectionType;
  label: string;
  maxPosts: number;
  category?: string;
}

const FeaturedPostsManagement = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [configs, setConfigs] = useState<FeaturedPostsConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSection, setSelectedSection] = useState<Section>({
    type: 'homepage_hero',
    label: 'Homepage Hero Section',
    maxPosts: 9,
  });
  const [selectedPosts, setSelectedPosts] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const sections: Section[] = [
    { type: 'homepage_hero', label: 'Homepage Hero Section', maxPosts: 9 },
    { type: 'homepage_popular', label: 'Homepage Popular Section', maxPosts: 10 },
    { type: 'category_hero', label: 'Crypto Category Hero', maxPosts: 5, category: 'Crypto' },
    { type: 'category_hero', label: 'Finance Category Hero', maxPosts: 5, category: 'Finance' },
    { type: 'category_hero', label: 'GameFi Category Hero', maxPosts: 5, category: 'GameFi' },
    { type: 'category_hero', label: 'Tech Category Hero', maxPosts: 5, category: 'Tech' },
  ];

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    loadSectionPosts();
  }, [selectedSection, configs]);

  const fetchData = async () => {
    try {
      const [postsResult, configsResult] = await Promise.all([
        supabase
          .from('posts')
          .select('*')
          .eq('status', 'published')
          .order('created_at', { ascending: false }),
        supabase.from('featured_posts_config').select('*'),
      ]);

      if (postsResult.error) throw postsResult.error;
      if (configsResult.error) throw configsResult.error;

      setPosts(postsResult.data || []);
      setConfigs(configsResult.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSectionPosts = () => {
    const config = configs.find(
      (c) =>
        c.section_type === selectedSection.type &&
        (selectedSection.category ? c.category === selectedSection.category : !c.category)
    );

    if (config) {
      setSelectedPosts(config.post_ids);
    } else {
      setSelectedPosts([]);
    }
  };

  const handleTogglePost = (postId: string) => {
    if (selectedPosts.includes(postId)) {
      setSelectedPosts(selectedPosts.filter((id) => id !== postId));
    } else {
      if (selectedPosts.length < selectedSection.maxPosts) {
        setSelectedPosts([...selectedPosts, postId]);
      } else {
        alert(`You can only select ${selectedSection.maxPosts} posts for this section`);
      }
    }
  };

  const handleSave = async () => {
    if (selectedPosts.length !== selectedSection.maxPosts) {
      alert(
        `Please select exactly ${selectedSection.maxPosts} posts for this section. Currently selected: ${selectedPosts.length}`
      );
      return;
    }

    setSaving(true);
    try {
      const existingConfig = configs.find(
        (c) =>
          c.section_type === selectedSection.type &&
          (selectedSection.category ? c.category === selectedSection.category : !c.category)
      );

      if (existingConfig) {
        const { error } = await supabase
          .from('featured_posts_config')
          .update({
            post_ids: selectedPosts,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existingConfig.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('featured_posts_config').insert({
          section_type: selectedSection.type,
          category: selectedSection.category || null,
          post_ids: selectedPosts,
          max_posts: selectedSection.maxPosts,
          updated_at: new Date().toISOString(),
        });

        if (error) throw error;
      }

      alert('Featured posts updated successfully!');
      fetchData();
    } catch (error) {
      console.error('Error saving featured posts:', error);
      alert('Failed to save featured posts');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Featured Posts Management</h1>
        <p className="text-gray-600 mt-1">
          Configure featured posts for different sections of your website
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Section Selector */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Sections</h2>
            <div className="space-y-2">
              {sections.map((section) => {
                const key = `${section.type}-${section.category || 'default'}`;
                const isSelected =
                  selectedSection.type === section.type &&
                  selectedSection.category === section.category;

                return (
                  <button
                    key={key}
                    onClick={() => setSelectedSection(section)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-primary-50 text-primary-600 font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="text-sm">{section.label}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {section.maxPosts} posts required
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Posts Selection */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedSection.label}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Select exactly {selectedSection.maxPosts} posts ({selectedPosts.length}/
                  {selectedSection.maxPosts} selected)
                </p>
              </div>
              <button
                onClick={handleSave}
                disabled={saving || selectedPosts.length !== selectedSection.maxPosts}
                className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Save Selection
                  </>
                )}
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 gap-4">
                {posts.map((post) => {
                  const isSelected = selectedPosts.includes(post.id);
                  const canSelect =
                    isSelected || selectedPosts.length < selectedSection.maxPosts;

                  return (
                    <div
                      key={post.id}
                      onClick={() => canSelect && handleTogglePost(post.id)}
                      className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? 'border-primary-500 bg-primary-50'
                          : canSelect
                          ? 'border-gray-300 hover:border-primary-300 hover:bg-gray-50'
                          : 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-50'
                      }`}
                    >
                      {/* Checkbox */}
                      <div className="mr-4">
                        <div
                          className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                            isSelected
                              ? 'bg-primary-500 border-primary-500'
                              : 'border-gray-300 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-4 h-4 text-white" />}
                        </div>
                      </div>

                      {/* Post Thumbnail */}
                      <img
                        src={post.image_url}
                        alt={post.title}
                        className="w-24 h-24 object-cover rounded-lg mr-4"
                      />

                      {/* Post Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 mb-1 truncate">
                          {post.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="capitalize">{post.category}</span>
                          <span>•</span>
                          <span>{new Date(post.created_at).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{(post.views || 0).toLocaleString()} views</span>
                        </div>
                      </div>

                      {/* Selection Order */}
                      {isSelected && (
                        <div className="ml-4 flex items-center justify-center w-10 h-10 bg-primary-500 text-white rounded-full font-bold">
                          {selectedPosts.indexOf(post.id) + 1}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedPostsManagement;

