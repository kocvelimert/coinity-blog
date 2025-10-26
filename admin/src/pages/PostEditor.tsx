import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase, Editor } from '../lib/supabase';
import BlockEditor, { Block } from '../components/BlockEditor';
import ImageUpload from '../components/ImageUpload';
import { Save, ArrowLeft, X } from 'lucide-react';

const PostEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [loading, setLoading] = useState(false);
  const [editors, setEditors] = useState<Editor[]>([]);
  const [saving, setSaving] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [thumbnail, setThumbnail] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [editorId, setEditorId] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [manualSlugEdit, setManualSlugEdit] = useState(false);

  const availableCategories = ['Crypto', 'Finance', 'GameFi', 'Tech'];

  useEffect(() => {
    fetchEditors();
    if (isEditMode) {
      fetchPost();
    }
  }, [id]);

  useEffect(() => {
    // Auto-generate slug from title (unless user manually edited slug)
    if (!manualSlugEdit && title) {
      const generatedSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setSlug(generatedSlug);
    }
  }, [title, manualSlugEdit]);

  const fetchEditors = async () => {
    try {
      const { data, error } = await supabase
        .from('editors')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      setEditors(data || []);
    } catch (error) {
      console.error('Error fetching editors:', error);
    }
  };

  const fetchPost = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      if (data) {
        setTitle(data.title);
        setSlug(data.slug);
        setExcerpt(data.excerpt);
        
        // Parse content as blocks or create default paragraph block from old content
        try {
          const parsedBlocks = typeof data.content === 'string' 
            ? JSON.parse(data.content)
            : data.content;
          setBlocks(Array.isArray(parsedBlocks) ? parsedBlocks : []);
        } catch {
          // If it's old string content, convert to a paragraph block
          if (data.content) {
            setBlocks([{
              id: `block-${Date.now()}`,
              type: 'paragraph',
              content: data.content
            }]);
          } else {
            setBlocks([]);
          }
        }
        
        setThumbnail(data.image_url);
        setCategory(data.category || '');
        setTags(data.tags || []);
        setEditorId(data.editor_id || '');
        setStatus(data.status);
      }
    } catch (error) {
      console.error('Error fetching post:', error);
      alert('Failed to load post');
    } finally {
      setLoading(false);
    }
  };


  const handleAddTag = () => {
    const normalizedTag = tagInput.trim().toLowerCase();
    if (normalizedTag && !tags.includes(normalizedTag)) {
      setTags([...tags, normalizedTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      alert('Please enter a title');
      return;
    }

    if (!slug.trim()) {
      alert('Please enter a slug');
      return;
    }

    if (!excerpt.trim()) {
      alert('Please enter an excerpt');
      return;
    }

    if (blocks.length === 0) {
      alert('Please add at least one content block');
      return;
    }

    if (!category) {
      alert('Please select a category');
      return;
    }

    if (!thumbnail) {
      alert('Please add a thumbnail image');
      return;
    }

    if (!editorId) {
      alert('Please select an editor');
      return;
    }

    setSaving(true);

    try {
      // Get current post status (for edit mode) to detect draft -> published change
      let previousStatus = 'draft';
      if (isEditMode && id) {
        const { data: currentPost } = await supabase
          .from('posts')
          .select('status')
          .eq('id', id)
          .single();
        previousStatus = currentPost?.status || 'draft';
      }

      const postData = {
        title,
        slug,
        excerpt,
        content: JSON.stringify(blocks), // Store blocks as JSON
        image_url: thumbnail,
        category,
        tags,
        editor_id: editorId,
        status,
        updated_at: new Date().toISOString(),
      };

      let savedPostId = id;

      if (isEditMode) {
        const { error } = await supabase
          .from('posts')
          .update(postData)
          .eq('id', id);

        if (error) throw error;
      } else {
        const { data: newPost, error } = await supabase.from('posts').insert({
          ...postData,
          created_at: new Date().toISOString(),
          published_at: new Date().toISOString(),
        }).select('id').single();

        if (error) throw error;
        savedPostId = newPost?.id;
      }

      // Check if we should send newsletter
      const shouldSendNewsletter = 
        status === 'published' && 
        (!isEditMode || previousStatus === 'draft');

      if (shouldSendNewsletter && savedPostId) {
        // Send newsletter in background (don't wait for it)
        supabase.functions.invoke('send-newsletter', {
          body: { post_id: savedPostId },
        }).then(({ data, error }) => {
          if (error) {
            console.error('Newsletter sending failed:', error);
          } else {
            console.log(`Newsletter sent to ${data?.sent || 0} subscribers`);
          }
        });
      }

      alert(`Post ${isEditMode ? 'updated' : 'created'} successfully!${shouldSendNewsletter ? ' Newsletter is being sent to subscribers.' : ''}`);
      navigate('/dashboard/posts');
    } catch (error: any) {
      console.error('Error saving post:', error);
      const errorMessage = error?.message || 'Failed to save post';
      alert(`Failed to save post: ${errorMessage}`);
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
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/dashboard/posts')}
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isEditMode ? 'Edit Article' : 'Create New Article'}
            </h1>
            <p className="text-gray-600 mt-1">
              {isEditMode ? 'Update your existing article' : 'Add a new article to your blog'}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter article title..."
                required
              />
            </div>

            {/* Slug */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Slug (URL) {!manualSlugEdit && <span className="text-xs text-gray-500">(Auto-generated)</span>}
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  setManualSlugEdit(true);
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="article-url-slug"
                required
              />
              <p className="text-sm text-gray-500 mt-2">
                URL: /post/{slug || 'your-slug-here'}
                {manualSlugEdit && (
                  <button
                    type="button"
                    onClick={() => setManualSlugEdit(false)}
                    className="ml-3 text-xs text-primary-600 hover:text-primary-700 underline"
                  >
                    Reset to auto-generate
                  </button>
                )}
              </p>
            </div>

            {/* Excerpt */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Excerpt *
              </label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows={3}
                placeholder="Brief description of the article..."
                required
              />
            </div>

            {/* Content Editor */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Content *
              </label>
              <BlockEditor blocks={blocks} onChange={setBlocks} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Publish Settings */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Publish Settings</h3>

              {/* Status */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>

              {/* Editor */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Editor *
                </label>
                <select
                  value={editorId}
                  onChange={(e) => setEditorId(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Editor</option>
                  {editors.map((editor) => (
                    <option key={editor.id} value={editor.id}>
                      {editor.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={saving}
                className="w-full bg-primary-500 text-white font-semibold py-3 rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    {isEditMode ? 'Update Article' : 'Create Article'}
                  </>
                )}
              </button>

              {/* Newsletter Info */}
              {status === 'published' && (
                <p className="text-xs text-gray-600 mt-3 text-center">
                  📧 Newsletter will be sent automatically when you save
                </p>
              )}
            </div>

            {/* Thumbnail */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <ImageUpload
                value={thumbnail}
                onChange={setThumbnail}
                bucket="post-thumbnails"
                label="Thumbnail Image *"
                maxSizeMB={5}
              />
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Category *
              </label>
              <div className="space-y-2">
                {availableCategories.map((cat) => (
                  <label key={cat} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={category === cat}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mr-3 w-5 h-5 text-primary-600 border-gray-300 focus:ring-primary-500"
                    />
                    <span className="text-gray-700">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Add a tag..."
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-2 hover:text-primary-900"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PostEditor;


