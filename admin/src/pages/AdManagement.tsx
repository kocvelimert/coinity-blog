import { useEffect, useState } from 'react';
import { supabase, Ad, Partner } from '../lib/supabase';
import {
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  ImageIcon,
  ExternalLink,
} from 'lucide-react';

const AdManagement = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [showAdModal, setShowAdModal] = useState(false);
  const [showPartnerModal, setShowPartnerModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [adsResult, partnersResult] = await Promise.all([
        supabase.from('ads').select('*').order('page_type', { ascending: true }),
        supabase
          .from('partners')
          .select('*')
          .order('display_order', { ascending: true }),
      ]);

      if (adsResult.error) throw adsResult.error;
      if (partnersResult.error) throw partnersResult.error;

      setAds(adsResult.data || []);
      setPartners(partnersResult.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAd = async (adData: Partial<Ad>) => {
    try {
      if (editingAd?.id) {
        const { error } = await supabase
          .from('ads')
          .update({ ...adData, updated_at: new Date().toISOString() })
          .eq('id', editingAd.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('ads').insert({
          ...adData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
        if (error) throw error;
      }
      fetchData();
      setShowAdModal(false);
      setEditingAd(null);
    } catch (error) {
      console.error('Error saving ad:', error);
      alert('Failed to save ad');
    }
  };

  const handleDeleteAd = async (id: string) => {
    if (!confirm('Are you sure you want to delete this ad?')) return;
    try {
      const { error } = await supabase.from('ads').delete().eq('id', id);
      if (error) throw error;
      fetchData();
    } catch (error) {
      console.error('Error deleting ad:', error);
      alert('Failed to delete ad');
    }
  };

  const handleSavePartner = async (partnerData: Partial<Partner>) => {
    try {
      if (editingPartner?.id) {
        const { error } = await supabase
          .from('partners')
          .update({ ...partnerData, updated_at: new Date().toISOString() })
          .eq('id', editingPartner.id);
        if (error) throw error;
      } else {
        const maxOrder =
          partners.length > 0
            ? Math.max(...partners.map((p) => p.display_order))
            : 0;
        const { error } = await supabase.from('partners').insert({
          ...partnerData,
          display_order: maxOrder + 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
        if (error) throw error;
      }
      fetchData();
      setShowPartnerModal(false);
      setEditingPartner(null);
    } catch (error) {
      console.error('Error saving partner:', error);
      alert('Failed to save partner');
    }
  };

  const handleDeletePartner = async (id: string) => {
    if (!confirm('Are you sure you want to delete this partner?')) return;
    try {
      const { error } = await supabase.from('partners').delete().eq('id', id);
      if (error) throw error;
      fetchData();
    } catch (error) {
      console.error('Error deleting partner:', error);
      alert('Failed to delete partner');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  const groupedAds = ads.reduce((acc, ad) => {
    if (!acc[ad.page_type]) acc[ad.page_type] = [];
    acc[ad.page_type].push(ad);
    return acc;
  }, {} as Record<string, Ad[]>);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Ad Management</h1>
        <p className="text-gray-600 mt-1">Manage advertisements and partner carousel</p>
      </div>

      {/* Ad Spaces Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Ad Spaces</h2>
          <button
            onClick={() => {
              setEditingAd(null);
              setShowAdModal(true);
            }}
            className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Ad
          </button>
        </div>

        <div className="space-y-6">
          {Object.entries(groupedAds).map(([pageType, pageAds]) => (
            <div key={pageType} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 capitalize">
                {pageType} Page
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pageAds.map((ad) => (
                  <div
                    key={ad.id}
                    className="border border-gray-300 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-video bg-gray-100 rounded-lg mb-3 overflow-hidden">
                      {ad.image_url ? (
                        <img
                          src={ad.image_url}
                          alt={ad.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ImageIcon className="w-12 h-12 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">{ad.name}</h4>
                    <div className="text-sm text-gray-600 space-y-1 mb-3">
                      <p>Position: {ad.position}</p>
                      <p>
                        Size: {ad.width || 'Auto'} × {ad.height || 'Auto'}
                      </p>
                      <p>
                        Status:{' '}
                        <span
                          className={
                            ad.is_active ? 'text-green-600' : 'text-red-600'
                          }
                        >
                          {ad.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingAd(ad);
                          setShowAdModal(true);
                        }}
                        className="flex-1 flex items-center justify-center px-3 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteAd(ad.id)}
                        className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partner Carousel Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Partner Carousel</h2>
          <button
            onClick={() => {
              setEditingPartner(null);
              setShowPartnerModal(true);
            }}
            className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Partner
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="border border-gray-300 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="h-32 bg-gray-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <h4 className="font-semibold text-gray-900 text-center mb-2">
                  {partner.name}
                </h4>
                <div className="text-sm text-gray-600 text-center mb-3">
                  <p>Order: {partner.display_order}</p>
                  <p>
                    Status:{' '}
                    <span
                      className={
                        partner.is_active ? 'text-green-600' : 'text-red-600'
                      }
                    >
                      {partner.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingPartner(partner);
                      setShowPartnerModal(true);
                    }}
                    className="flex-1 flex items-center justify-center px-3 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeletePartner(partner.id)}
                    className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ad Modal */}
      {showAdModal && (
        <AdModal
          ad={editingAd}
          onSave={handleSaveAd}
          onClose={() => {
            setShowAdModal(false);
            setEditingAd(null);
          }}
        />
      )}

      {/* Partner Modal */}
      {showPartnerModal && (
        <PartnerModal
          partner={editingPartner}
          onSave={handleSavePartner}
          onClose={() => {
            setShowPartnerModal(false);
            setEditingPartner(null);
          }}
        />
      )}
    </div>
  );
};

// Ad Modal Component
const AdModal = ({
  ad,
  onSave,
  onClose,
}: {
  ad: Ad | null;
  onSave: (data: Partial<Ad>) => void;
  onClose: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: ad?.name || '',
    page_type: ad?.page_type || 'homepage',
    position: ad?.position || 'sidebar',
    image_url: ad?.image_url || '',
    link_url: ad?.link_url || '',
    alt_text: ad?.alt_text || '',
    width: ad?.width || null,
    height: ad?.height || null,
    is_active: ad?.is_active ?? true,
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {ad ? 'Edit Ad' : 'Add New Ad'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(formData);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ad Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Page Type *
              </label>
              <select
                value={formData.page_type}
                onChange={(e) =>
                  setFormData({ ...formData, page_type: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="homepage">Homepage</option>
                <option value="category">Category</option>
                <option value="post">Post</option>
                <option value="tag">Tag</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Position *
              </label>
              <select
                value={formData.position}
                onChange={(e) =>
                  setFormData({ ...formData, position: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="hero">Hero</option>
                <option value="sidebar">Sidebar</option>
                <option value="content">Content</option>
                <option value="footer">Footer</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image URL *
            </label>
            <input
              type="url"
              value={formData.image_url}
              onChange={(e) =>
                setFormData({ ...formData, image_url: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Link URL
            </label>
            <input
              type="url"
              value={formData.link_url}
              onChange={(e) =>
                setFormData({ ...formData, link_url: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Alt Text
            </label>
            <input
              type="text"
              value={formData.alt_text}
              onChange={(e) =>
                setFormData({ ...formData, alt_text: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Width (px)
              </label>
              <input
                type="number"
                value={formData.width || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    width: e.target.value ? parseInt(e.target.value) : null,
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Height (px)
              </label>
              <input
                type="number"
                value={formData.height || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    height: e.target.value ? parseInt(e.target.value) : null,
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="is_active"
              checked={formData.is_active}
              onChange={(e) =>
                setFormData({ ...formData, is_active: e.target.checked })
              }
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="is_active" className="ml-3 text-sm text-gray-700">
              Active
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-primary-500 text-white font-semibold py-3 rounded-lg hover:bg-primary-600 transition-colors"
            >
              <Save className="w-5 h-5 inline mr-2" />
              Save Ad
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

// Partner Modal Component
const PartnerModal = ({
  partner,
  onSave,
  onClose,
}: {
  partner: Partner | null;
  onSave: (data: Partial<Partner>) => void;
  onClose: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: partner?.name || '',
    logo_url: partner?.logo_url || '',
    website_url: partner?.website_url || '',
    display_order: partner?.display_order || 0,
    is_active: partner?.is_active ?? true,
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {partner ? 'Edit Partner' : 'Add Partner'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(formData);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Partner Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Logo URL *
            </label>
            <input
              type="url"
              value={formData.logo_url}
              onChange={(e) =>
                setFormData({ ...formData, logo_url: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Website URL
            </label>
            <input
              type="url"
              value={formData.website_url}
              onChange={(e) =>
                setFormData({ ...formData, website_url: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Display Order
            </label>
            <input
              type="number"
              value={formData.display_order}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  display_order: parseInt(e.target.value) || 0,
                })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="partner_active"
              checked={formData.is_active}
              onChange={(e) =>
                setFormData({ ...formData, is_active: e.target.checked })
              }
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label
              htmlFor="partner_active"
              className="ml-3 text-sm text-gray-700"
            >
              Active
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-primary-500 text-white font-semibold py-3 rounded-lg hover:bg-primary-600 transition-colors"
            >
              <Save className="w-5 h-5 inline mr-2" />
              Save Partner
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

export default AdManagement;

