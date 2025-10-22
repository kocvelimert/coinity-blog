import { useEffect, useState } from 'react';
import { supabase, Editor } from '../lib/supabase';
import { Plus, Edit, Trash2, Save, X, User } from 'lucide-react';

const EditorManagement = () => {
  const [editors, setEditors] = useState<Editor[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEditor, setEditingEditor] = useState<Editor | null>(null);

  useEffect(() => {
    fetchEditors();
  }, []);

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
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this editor?')) return;

    try {
      const { error } = await supabase.from('editors').delete().eq('id', id);
      if (error) throw error;
      fetchEditors();
    } catch (error) {
      console.error('Error deleting editor:', error);
      alert('Failed to delete editor');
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
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Editor Management</h1>
          <p className="text-gray-600 mt-1">Manage your editorial team</p>
        </div>
        <button
          onClick={() => {
            setEditingEditor(null);
            setShowModal(true);
          }}
          className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Editor
        </button>
      </div>

      {/* Editors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {editors.map((editor) => (
          <div
            key={editor.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            {/* Profile Image */}
            <div className="flex flex-col items-center mb-4">
              {editor.profile_image_url ? (
                <img
                  src={editor.profile_image_url}
                  alt={editor.name}
                  className="w-24 h-24 rounded-full object-cover mb-4"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mb-4">
                  <User className="w-12 h-12 text-white" />
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900 text-center">
                {editor.name}
              </h3>
              {editor.bio && (
                <p className="text-sm text-gray-600 text-center mt-2">{editor.bio}</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setEditingEditor(editor);
                  setShowModal(true);
                }}
                className="flex-1 flex items-center justify-center px-3 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </button>
              <button
                onClick={() => handleDelete(editor.id)}
                className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {/* Empty State */}
        {editors.length === 0 && (
          <div className="col-span-full text-center py-12">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No editors yet</h3>
            <p className="text-gray-600 mb-4">Get started by adding your first editor</p>
            <button
              onClick={() => {
                setEditingEditor(null);
                setShowModal(true);
              }}
              className="inline-flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Editor
            </button>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {showModal && (
        <EditorModal
          editor={editingEditor}
          onSave={fetchEditors}
          onClose={() => {
            setShowModal(false);
            setEditingEditor(null);
          }}
        />
      )}
    </div>
  );
};

// Editor Modal Component
const EditorModal = ({
  editor,
  onSave,
  onClose,
}: {
  editor: Editor | null;
  onSave: () => void;
  onClose: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: editor?.name || '',
    profile_image_url: editor?.profile_image_url || '',
    bio: editor?.bio || '',
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editor?.id) {
        const { error } = await supabase
          .from('editors')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editor.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('editors').insert({
          ...formData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

        if (error) throw error;
      }

      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving editor:', error);
      alert('Failed to save editor');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {editor ? 'Edit Editor' : 'Add New Editor'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter editor name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profile Image URL
            </label>
            <input
              type="url"
              value={formData.profile_image_url}
              onChange={(e) =>
                setFormData({ ...formData, profile_image_url: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="https://example.com/image.jpg"
            />
            {formData.profile_image_url && (
              <div className="mt-3 flex justify-center">
                <img
                  src={formData.profile_image_url}
                  alt="Preview"
                  className="w-24 h-24 rounded-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              rows={3}
              placeholder="Brief bio or title..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-primary-500 text-white font-semibold py-3 rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Save Editor
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditorManagement;

