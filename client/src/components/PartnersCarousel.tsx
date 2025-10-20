import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Partner {
  id: string;
  name: string;
  logo_url: string;
  website_url: string | null;
  display_order: number;
}

const PartnersCarousel = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    try {
      const { data, error } = await supabase
        .from('partners')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;

      setPartners(data || []);
    } catch (error) {
      console.error('Error fetching partners:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || partners.length === 0) {
    return null;
  }

  // Duplicate partners for seamless infinite scroll
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-12 mt-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
          Our Partners
        </h2>

        {/* Carousel Container */}
        <div className="relative overflow-hidden">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

          {/* Scrolling track */}
          <div className="partners-track hover:pause-animation">
            <div className="partners-slide">
              {duplicatedPartners.map((partner, index) => (
                <a
                  key={`${partner.id}-${index}`}
                  href={partner.website_url || '#'}
                  target={partner.website_url ? '_blank' : '_self'}
                  rel={partner.website_url ? 'noopener noreferrer' : ''}
                  className="partner-item group"
                >
                  <div className="flex flex-col items-center justify-center p-4 transition-transform duration-300 group-hover:scale-105">
                    {/* Logo */}
                    <div className="w-48 h-28 mb-2 flex items-center justify-center">
                      <img
                        src={partner.logo_url}
                        alt={partner.name}
                        className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyIiBoZWlnaHQ9IjExMiIgdmlld0JveD0iMCAwIDE5MiAxMTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE5MiIgaGVpZ2h0PSIxMTIiIGZpbGw9IiNFNUU3RUIiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzlDQTNCMCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiPkxvZ288L3RleHQ+PC9zdmc+';
                        }}
                      />
                    </div>
                    
                    {/* Partner Name */}
                    <p className="text-xs font-medium text-gray-600 group-hover:text-purple-600 transition-colors duration-300 text-center">
                      {partner.name}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .partners-track {
          display: flex;
          width: 100%;
        }

        .partners-slide {
          display: flex;
          animation: scroll 40s linear infinite;
          will-change: transform;
        }

        .partner-item {
          flex: 0 0 auto;
          width: 240px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }

        .partners-track:hover .partners-slide {
          animation-play-state: paused;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        @media (max-width: 768px) {
          .partner-item {
            width: 180px;
          }
          
          .partners-slide {
            animation-duration: 25s;
          }
        }
      `}</style>
    </section>
  );
};

export default PartnersCarousel;

