import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { fetchTopCoins, formatPrice, formatChange, type CryptoCoin } from '../lib/coinranking';

const CryptoTicker = () => {
  const [coins, setCoins] = useState<CryptoCoin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch cryptocurrency data
  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchTopCoins(20);
      setCoins(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch crypto prices');
      setLoading(false);
      console.error('Error fetching crypto data:', err);
    }
  }, []);

  // Initial fetch and set up 15-minute interval
  useEffect(() => {
    fetchData();

    // Update every 15 minutes (900,000 milliseconds)
    const interval = setInterval(() => {
      fetchData();
    }, 15 * 60 * 1000);

    return () => clearInterval(interval);
  }, [fetchData]);

  if (loading) {
    return (
      <div className="py-3 border-b" style={{ backgroundColor: 'rgba(160, 85, 247, 0.10)' }}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-center space-x-2">
            <RefreshCw className="w-4 h-4 animate-spin text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Loading crypto prices...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-800 py-3 border-b border-red-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-center space-x-2">
            <span className="text-sm font-medium">{error}</span>
            <button
              onClick={fetchData}
              className="text-red-600 hover:text-red-800 underline text-sm"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Duplicate coins for seamless infinite scroll
  const duplicatedCoins = [...coins, ...coins, ...coins];

  return (
    <div className="py-3 border-b border-purple-200 overflow-hidden relative" style={{ backgroundColor: 'rgba(160, 85, 247, 0.15)' }}>
      {/* Gradient overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, rgba(160, 85, 247, 0.15), transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, rgba(160, 85, 247, 0.15), transparent)' }} />

      {/* Scrolling track */}
      <div className="crypto-track">
        <div className="crypto-slide">
          {duplicatedCoins.map((coin, index) => {
            const isPositive = parseFloat(coin.change) >= 0;
            return (
              <div
                key={`${coin.uuid}-${index}`}
                className="crypto-item"
              >
                <div className="flex items-center space-x-2 py-1">
                  {/* Coin icon */}
                  <img
                    src={coin.iconUrl}
                    alt={coin.name}
                    className="w-5 h-5 rounded-full"
                    onError={(e) => {
                      e.currentTarget.src = '/logo.png';
                    }}
                  />
                  
                  {/* Coin symbol */}
                  <span className="font-semibold text-sm text-gray-800">{coin.symbol}</span>
                  
                  {/* Price */}
                  <span className="text-sm font-medium text-gray-700">
                    {formatPrice(coin.price)}
                  </span>
                  
                  {/* Change percentage */}
                  <span
                    className={`flex items-center space-x-0.5 text-xs font-medium px-1.5 py-0.5 rounded ${
                      isPositive
                        ? 'bg-green-500/20 text-green-700'
                        : 'bg-red-500/20 text-red-700'
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{formatChange(coin.change)}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        .crypto-track {
          display: flex;
          width: 100%;
        }

        .crypto-slide {
          display: flex;
          animation: cryptoScroll 30s linear infinite;
          will-change: transform;
        }

        .crypto-item {
          flex: 0 0 auto;
          padding: 0 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .crypto-track:hover .crypto-slide {
          animation-play-state: paused;
        }

        @keyframes cryptoScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        @media (max-width: 768px) {
          .crypto-slide {
            animation-duration: 20s;
          }
        }
      `}</style>
    </div>
  );
};

export default CryptoTicker;

