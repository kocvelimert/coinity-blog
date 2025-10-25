import { useEffect, useState } from 'react';
import { supabase, Post, FeaturedPostsConfig } from '../lib/supabase';
import { Save, RefreshCw, X, GripVertical } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

type SectionType = 'homepage_hero' | 'homepage_popular' | 'category_hero';

interface Section {
  id: string;
  type: SectionType;
  label: string;
  maxPosts: number;
  category?: string;
}

const sections: Section[] = [
  { id: 'homepage_hero', type: 'homepage_hero', label: 'Homepage Hero Section', maxPosts: 8 },
  { id: 'homepage_popular', type: 'homepage_popular', label: 'Homepage Popular Section', maxPosts: 10 },
  { id: 'crypto_hero', type: 'category_hero', label: 'Crypto Category Hero', maxPosts: 5, category: 'Crypto' },
  { id: 'finance_hero', type: 'category_hero', label: 'Finance Category Hero', maxPosts: 5, category: 'Finance' },
  { id: 'gamefi_hero', type: 'category_hero', label: 'GameFi Category Hero', maxPosts: 5, category: 'GameFi' },
  { id: 'tech_hero', type: 'category_hero', label: 'Tech Category Hero', maxPosts: 5, category: 'Tech' },
];

interface SortablePostCardProps {
  post: Post;
  index: number;
  onChangePost: (index: number) => void;
  onRemove: (index: number) => void;
}

const SortablePostCard = ({ post, index, onChangePost, onRemove }: SortablePostCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: post.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex items-center gap-3">
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 rounded"
        >
          <GripVertical className="w-5 h-5 text-gray-400" />
        </button>

        {/* Order Number */}
        <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-sm">
          {index + 1}
        </div>

        {/* Thumbnail */}
        {post.image_url && (
          <img
            src={post.image_url}
            alt={post.title}
            className="w-16 h-16 object-cover rounded flex-shrink-0"
          />
        )}

        {/* Post Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 truncate">{post.title}</h4>
          <p className="text-sm text-gray-500">{post.category}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onChangePost(index)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Change
          </button>
          <button
            onClick={() => onRemove(index)}
            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            title="Remove post"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const FeaturedPostsManagement = () => {
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [selectedSection, setSelectedSection] = useState<Section>(sections[0]);
  const [sectionPosts, setSectionPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showChangeModal, setShowChangeModal] = useState(false);
  const [changingIndex, setChangingIndex] = useState<number | null>(null);
  const [availablePosts, setAvailablePosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    fetchAllPosts();
  }, []);

  useEffect(() => {
    if (allPosts.length > 0) {
      loadSectionPosts();
    }
  }, [selectedSection, allPosts]);

  const fetchAllPosts = async () => {
    try {
      const { data: posts, error: postsError } = await supabase
        .from('posts')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false });

      if (postsError) throw postsError;
      setAllPosts(posts || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSectionPosts = async () => {
    try {
      // Build query with proper null handling
      let query = supabase
        .from('featured_posts_config')
        .select('*')
        .eq('section_type', selectedSection.type);
      
      // Handle category filtering correctly
      if (selectedSection.category) {
        query = query.eq('category', selectedSection.category);
      } else {
        query = query.is('category', null);
      }
      
      const { data: config, error } = await query.maybeSingle();

      if (error && error.code !== 'PGRST116') throw error;

      if (config && config.post_ids && config.post_ids.length > 0) {
        // Fetch posts in the order specified by post_ids
        const orderedPosts = config.post_ids
          .map((id: string) => allPosts.find((p) => p.id === id))
          .filter((p): p is Post => p !== undefined);
        
        setSectionPosts(orderedPosts);
      } else {
        setSectionPosts([]);
      }
    } catch (error) {
      console.error('Error loading section posts:', error);
      setSectionPosts([]);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setSectionPosts((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleChangePost = (index: number) => {
    setChangingIndex(index);
    
    // Filter available posts based on section type
    let filtered = allPosts;
    if (selectedSection.category) {
      filtered = allPosts.filter((p) => p.category === selectedSection.category);
    }
    
    // Exclude already selected posts (except the one being replaced)
    const selectedIds = sectionPosts.map((p, i) => i !== index ? p.id : null).filter(Boolean);
    filtered = filtered.filter((p) => !selectedIds.includes(p.id));
    
    setAvailablePosts(filtered);
    setSearchTerm('');
    setShowChangeModal(true);
  };

  const handleAddPost = () => {
    if (sectionPosts.length >= selectedSection.maxPosts) {
      alert(`Maximum ${selectedSection.maxPosts} posts allowed`);
      return;
    }
    
    // Set changing index to the next position
    setChangingIndex(sectionPosts.length);
    
    // Filter available posts based on section type
    let filtered = allPosts;
    if (selectedSection.category) {
      filtered = allPosts.filter((p) => p.category === selectedSection.category);
    }
    
    // Exclude already selected posts
    const selectedIds = sectionPosts.map((p) => p.id);
    filtered = filtered.filter((p) => !selectedIds.includes(p.id));
    
    setAvailablePosts(filtered);
    setSearchTerm('');
    setShowChangeModal(true);
  };

  const handleSelectNewPost = (post: Post) => {
    if (changingIndex === null) return;

    const newPosts = [...sectionPosts];
    
    if (changingIndex >= newPosts.length) {
      // Adding new post
      newPosts.push(post);
    } else {
      // Replacing existing post
      newPosts[changingIndex] = post;
    }
    
    setSectionPosts(newPosts);
    setShowChangeModal(false);
    setChangingIndex(null);
  };

  const handleRemovePost = (index: number) => {
    if (!confirm('Remove this post from the section?')) return;
    
    const newPosts = sectionPosts.filter((_, i) => i !== index);
    setSectionPosts(newPosts);
  };

  const handleUpdateSection = async () => {
    if (sectionPosts.length === 0) {
      alert('Please add at least one post to this section');
      return;
    }

    setSaving(true);
    try {
      const postIds = sectionPosts.map((p) => p.id);

      // Build query to find existing config with proper null handling
      let findQuery = supabase
        .from('featured_posts_config')
        .select('id')
        .eq('section_type', selectedSection.type);
      
      if (selectedSection.category) {
        findQuery = findQuery.eq('category', selectedSection.category);
      } else {
        findQuery = findQuery.is('category', null);
      }
      
      const { data: existing, error: findError } = await findQuery.maybeSingle();
      
      if (findError && findError.code !== 'PGRST116') {
        throw findError;
      }

      if (existing) {
        // Update existing config by ID
        const { error } = await supabase
          .from('featured_posts_config')
          .update({
            post_ids: postIds,
            max_posts: selectedSection.maxPosts,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existing.id);

        if (error) throw error;
      } else {
        // Insert new config
        const { error } = await supabase
          .from('featured_posts_config')
          .insert({
            section_type: selectedSection.type,
            category: selectedSection.category || null,
            post_ids: postIds,
            max_posts: selectedSection.maxPosts,
          });

        if (error) throw error;
      }

      alert('Section updated successfully!');
      // Reload section posts to show updated data
      await loadSectionPosts();
    } catch (error) {
      console.error('Error updating section:', error);
      alert('Failed to update section');
    } finally {
      setSaving(false);
    }
  };

  const filteredAvailablePosts = availablePosts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          Drag posts to reorder, use "Change" button to replace posts
        </p>
      </div>

      {/* Section Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex overflow-x-auto">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setSelectedSection(section)}
              className={`px-6 py-3 font-medium whitespace-nowrap border-b-2 transition-colors ${
                selectedSection.id === section.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Section Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">{selectedSection.label}</h3>
            <p className="text-sm text-gray-600 mt-1">
              Maximum posts: {selectedSection.maxPosts} | 
              Current: {sectionPosts.length} posts
              {selectedSection.category && ` | Category: ${selectedSection.category}`}
            </p>
          </div>
          <button
            onClick={handleUpdateSection}
            disabled={saving || sectionPosts.length === 0}
            className="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <Save className="w-5 h-5" />
            {saving ? 'Updating...' : 'Update Section'}
          </button>
        </div>
      </div>

      {/* Posts List (Draggable) */}
      {sectionPosts.length > 0 ? (
        <>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={sectionPosts.map((p) => p.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3">
                {sectionPosts.map((post, index) => (
                  <SortablePostCard
                    key={post.id}
                    post={post}
                    index={index}
                    onChangePost={handleChangePost}
                    onRemove={handleRemovePost}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
          
          {/* Add More Posts Button */}
          {sectionPosts.length < selectedSection.maxPosts && (
            <button
              onClick={handleAddPost}
              className="w-full mt-4 py-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 hover:bg-primary-50 transition-all font-medium"
            >
              + Add Post ({sectionPosts.length}/{selectedSection.maxPosts})
            </button>
          )}
        </>
      ) : (
        <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <p className="text-gray-500 mb-4">No posts configured for this section</p>
          <button
            onClick={handleAddPost}
            className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            Add First Post
          </button>
        </div>
      )}

      {/* Change Post Modal */}
      {showChangeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Select Post</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedSection.category
                    ? `Showing ${selectedSection.category} posts only`
                    : 'Showing all posts'}
                </p>
              </div>
              <button
                onClick={() => setShowChangeModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Search */}
            <div className="p-6 border-b border-gray-200">
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Posts Grid */}
            <div className="flex-1 overflow-y-auto p-6">
              {filteredAvailablePosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredAvailablePosts.map((post) => (
                    <button
                      key={post.id}
                      onClick={() => handleSelectNewPost(post)}
                      className="bg-white border border-gray-200 rounded-lg p-4 hover:border-primary-500 hover:shadow-md transition-all text-left"
                    >
                      <div className="flex gap-3">
                        {post.image_url && (
                          <img
                            src={post.image_url}
                            alt={post.title}
                            className="w-20 h-20 object-cover rounded flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 line-clamp-2">
                            {post.title}
                          </h4>
                          <p className="text-sm text-gray-500 mt-1">{post.category}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">No posts available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeaturedPostsManagement;
