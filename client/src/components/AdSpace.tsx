import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Ad {
  id: string;
  slot_type: 'primary_horizontal' | 'secondary_horizontal' | 'vertical';
  name: string;
  image_url: string;
  link_url: string | null;
  is_active: boolean;
}

interface AdSpaceProps {
  type: 'horizontal' | 'vertical';
  slot?: 'primary' | 'secondary'; // Optional: specify which horizontal slot
  className?: string;
}

const AdSpace = ({ type, slot = 'primary', className = '' }: AdSpaceProps) => {
  const [ad, setAd] = useState<Ad | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAd();
  }, [type, slot]);

  const fetchAd = async () => {
    try {
      // Determine which slot to fetch
      let slotType: 'primary_horizontal' | 'secondary_horizontal' | 'vertical';
      
      if (type === 'vertical') {
        slotType = 'vertical';
      } else {
        // For horizontal, use the slot prop (default: primary)
        slotType = slot === 'secondary' ? 'secondary_horizontal' : 'primary_horizontal';
      }
      
      const { data, error } = await supabase
        .from('ad_spaces')
        .select('*')
        .eq('slot_type', slotType)
        .eq('is_active', true)
        .single();

      if (error) throw error;
      setAd(data);
    } catch (error) {
      console.error('Error fetching ad:', error);
      setAd(null);
    } finally {
      setLoading(false);
    }
  };

  const dimensions = {
    horizontal: 'h-24 md:h-32',
    vertical: 'h-[600px]',
  };

  if (loading) {
    return (
      <div
        className={`bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg animate-pulse ${dimensions[type]} ${className}`}
      />
    );
  }

  // If no ad or ad not active, show placeholder
  if (!ad || !ad.image_url) {
    return (
      <div
        className={`bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center ${dimensions[type]} ${className}`}
      >
        <div className="text-center">
          <p className="text-gray-500 text-sm font-medium">Advertisement</p>
          <p className="text-gray-400 text-xs mt-1">Sponsor Space Available</p>
        </div>
      </div>
    );
  }

  // Display the actual ad
  const AdContent = () => (
    <div
      className={`rounded-lg overflow-hidden ${dimensions[type]} ${className}`}
    >
      <img
        src={ad.image_url}
        alt={ad.name}
        className="w-full h-full object-cover"
      />
    </div>
  );

  // If there's a link, wrap in anchor tag
  if (ad.link_url) {
    return (
      <a
        href={ad.link_url}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="block hover:opacity-90 transition-opacity"
      >
        <AdContent />
      </a>
    );
  }

  return <AdContent />;
};

export default AdSpace;
