// Coinranking API Service
const API_KEY = import.meta.env.VITE_COINRANKING_API_KEY;
const BASE_URL = import.meta.env.VITE_COINRANKING_URL;

export interface CryptoCoin {
  uuid: string;
  symbol: string;
  name: string;
  iconUrl: string;
  price: string;
  change: string;
  rank: number;
  color?: string;
}

export interface CoinrankingResponse {
  status: string;
  data: {
    stats: {
      total: number;
      totalCoins: number;
      totalMarkets: number;
      totalExchanges: number;
      totalMarketCap: string;
      total24hVolume: string;
    };
    coins: CryptoCoin[];
  };
}

/**
 * Fetch top cryptocurrencies from Coinranking API
 * @param limit - Number of coins to fetch (default: 20)
 * @returns Promise with array of cryptocurrency data
 */
export async function fetchTopCoins(limit: number = 20): Promise<CryptoCoin[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/coins?limit=${limit}&orderBy=marketCap&orderDirection=desc`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-access-token': API_KEY,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: CoinrankingResponse = await response.json();
    return data.data.coins;
  } catch (error) {
    console.error('Error fetching cryptocurrency data:', error);
    throw error;
  }
}

/**
 * Format price with appropriate decimal places and currency symbol
 */
export function formatPrice(price: string): string {
  const numPrice = parseFloat(price);
  
  if (numPrice >= 1000) {
    return `$${numPrice.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  } else if (numPrice >= 1) {
    return `$${numPrice.toFixed(2)}`;
  } else if (numPrice >= 0.01) {
    return `$${numPrice.toFixed(4)}`;
  } else {
    return `$${numPrice.toFixed(6)}`;
  }
}

/**
 * Format percentage change with + or - sign
 */
export function formatChange(change: string): string {
  const numChange = parseFloat(change);
  return numChange >= 0 ? `+${numChange.toFixed(2)}%` : `${numChange.toFixed(2)}%`;
}

