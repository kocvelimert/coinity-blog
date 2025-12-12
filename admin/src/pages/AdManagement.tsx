import { useEffect, useState } from 'react';
import { supabase, Ad, Partner } from '../lib/supabase';
import ImageUpload from '../components/ImageUpload';
import { Plus, Edit, Trash2, Save, X, ExternalLink, Image as ImageIcon } from 'lucide-react';

// Ad dimensions for each slot type
const AD_DIMENSIONS = {
  primary_horizontal: { width: 728, height: 90, label: 'Primary Horizontal Ad' },
  secondary_horizontal: { width: 728, height: 90, label: 'Secondary Horizontal Ad' },
  vertical: { width: 300, height: 600, label: 'Vertical Sidebar Ad' },
};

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
        supabase
          .from('ad_spaces')
          .select('*')
          .order('slot_type', { ascending: true }),
        supabase
          .from('partners')
          .select('*')
          .order('created_at', { ascending: true }),
      ]);

      if (adsResult.error) throw adsResult.error;
      if (partnersResult.error) throw partnersResult.error;
      let adsData = adsResult.data || [];
      const requiredSlots = ['primary_horizontal', 'secondary_horizontal', 'vertical'];
      const missingSlots = requiredSlots.filter(
        slot => !adsData.find(ad => ad.slot_type === slot)
      );
      if (missingSlots.length > 0) {
        // Create missing ad slots
        const newSlots = missingSlots.map(slotType => ({
          slot_type: slotType,
          name: AD_DIMENSIONS[slotType].label,
          is_active: false,
          image_url: '',
          link_url: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }));
        await supabase.from('ad_spaces').insert(newSlots);
        // Re-fetch
        const { data: requery } = await supabase.from('ad_spaces').select('*').order('slot_type', { ascending: true });
        adsData = requery || adsData;
      }
      setAds(adsData);
      setPartners(partnersResult.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAd = async (adData: Partial<Ad>) => {
    try {
      if (!editingAd?.id) {
        alert('No ad selected');
        return;
      }

      const updateData = {
        name: adData.name,
        image_url: adData.image_url,
        link_url: adData.link_url || null,
        is_active: adData.is_active,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('ad_spaces')
        .update(updateData)
        .eq('id', editingAd.id);

      if (error) throw error;

      fetchData();
      setShowAdModal(false);
      setEditingAd(null);
    } catch (error) {
      console.error('Error saving ad:', error);
      alert('Failed to save ad');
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
        const { error } = await supabase.from('partners').insert({
          ...partnerData,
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

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Ad Management</h1>
        <p className="text-gray-600 mt-1">Manage advertisements and partner carousel</p>
      </div>

      {/* Ad Spaces Section - 3 Fixed Slots */}
      <div className="mb-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Ad Spaces</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manage the 3 ad spaces displayed across all pages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {['primary_horizontal', 'secondary_horizontal', 'vertical'].map((type) => {
            const ad = ads.find((a) => a.slot_type === type) || {
              id: undefined, slot_type: type, name: AD_DIMENSIONS[type].label, image_url: '', link_url: '', is_active: false
            };
            const dimensions = AD_DIMENSIONS[ad.slot_type];
            return (
              <div
                key={ad.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                {/* Ad Preview */}
                <div
                  className="bg-gray-100 rounded-lg mb-4 overflow-hidden flex items-center justify-center"
                  style={{
                    height: ad.slot_type === 'vertical' ? '300px' : '120px',
                  }}
                >
                  {ad.image_url ? (
                    <img
                      src={ad.image_url}
                      alt={ad.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">No ad image</p>
                    </div>
                  )}
                </div>

                {/* Ad Info */}
                <div className="mb-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {dimensions.label}
                  </h3>
                  <div className="space-y-1 text-sm">
                    <p className="text-gray-600">
                      <span className="font-medium">Dimensions:</span>{' '}
                      {dimensions.width} × {dimensions.height}px
                    </p>
                    <p className="text-gray-600">
                      <span className="font-medium">Name:</span> {ad.name || 'Not set'}
                    </p>
                    {ad.link_url && (
                      <p className="text-gray-600 flex items-center gap-1">
                        <span className="font-medium">Link:</span>
                        <a
                          href={ad.link_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:underline flex items-center gap-1"
                        >
                          URL <ExternalLink className="w-3 h-3" />
                        </a>
                      </p>
                    )}
                    <p>
                      <span className="font-medium">Status:</span>{' '}
                      <span
                        className={ad.is_active ? 'text-green-600' : 'text-red-600'}
                      >
                        {ad.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Edit Button */}
                <button
                  onClick={() => {
                    setEditingAd(ad);
                    setShowAdModal(true);
                  }}
                  className="w-full flex items-center justify-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Ad Space
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Partner Carousel Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Partner Carousel</h2>
            <p className="text-sm text-gray-600 mt-1">
              Manage partner logos displayed in the carousel
            </p>
          </div>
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
      {showAdModal && editingAd && (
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
  ad: Ad;
  onSave: (data: Partial<Ad>) => void;
  onClose: () => void;
}) => {
  const [formData, setFormData] = useState({
    name: ad.name || '',
    image_url: ad.image_url || '',
    link_url: ad.link_url || '',
    is_active: ad.is_active ?? true,
  });
  const [error, setError] = useState<string | null>(null);
  const dimensions = AD_DIMENSIONS[ad.slot_type];

  // Helper for loading preview and validation
  async function validateImageDimensions(url: string) {
    return new Promise<{width:number;height:number}>((resolve, reject) => {
      const img = new window.Image();
      img.onload = () => resolve({width: img.width, height: img.height});
      img.onerror = reject;
      img.src = url;
    });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if(!formData.name.trim()) { setError('Ad name required.'); return; }
    if(!formData.image_url) { setError('Ad image required.'); return; }
    // Validate dimensions
    try {
      const { width, height } = await validateImageDimensions(formData.image_url);
      if (ad.slot_type === 'vertical' && (width !== 300 || height !== 600)) {
        setError('Vertical ad image must be 300×600 pixels');
        return;
      }
      if ((ad.slot_type === 'primary_horizontal' || ad.slot_type === 'secondary_horizontal') && (width !== 728 || height !== 90)) {
        setError('Horizontal ad image must be 728×90 pixels');
        return;
      }
    } catch (imgError) {
      setError('Cannot load or validate image—please try re-uploading.');
      return;
    }
    // Validate brand site URL
    if(formData.link_url && !/^https?:\/\//.test(formData.link_url)) {
      setError('Link URL must start with http:// or https://');
      return;
    }
    // All good—call onSave
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Edit {dimensions.label}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Required dimensions: {dimensions.width} × {dimensions.height} pixels
            </p>
          </div>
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
              Ad Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., CoinMarketCap Banner"
              required
            />
          </div>

          <div>
            <ImageUpload
              value={formData.image_url}
              onChange={(url) => setFormData({ ...formData, image_url: url })}
              bucket="ad-images"
              label={`Ad Image * (${dimensions.width}×${dimensions.height}px)`}
              maxSizeMB={5}
            />
            <p className="text-xs text-gray-500 mt-1">
              Recommended: {dimensions.width} × {dimensions.height} pixels
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Link URL
            </label>
            <input
              type="url"
              value={formData.link_url}
              onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              placeholder="https://brand-website.com"
            />
            <p className="text-xs text-gray-500 mt-1">Enter the brand's website (ad will open this in a new tab)</p>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="is_active"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="is_active" className="ml-3 text-sm text-gray-700">
              Active (display this ad on the website)
            </label>
          </div>

          {error && (
            <div className="text-red-600 font-medium text-sm pb-2">{error}</div>
          )}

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
            <ImageUpload
              value={formData.logo_url}
              onChange={(url) => setFormData({ ...formData, logo_url: url })}
              bucket="partner-logos"
              label="Partner Logo *"
              maxSizeMB={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Website URL
            </label>
            <input
              type="url"
              value={formData.website_url}
              onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="partner_active"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="partner_active" className="ml-3 text-sm text-gray-700">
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
