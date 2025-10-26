# Cryptocurrency Live Price Ticker

## Overview
A real-time cryptocurrency price ticker that displays the top 20 cryptocurrencies by market cap. The widget automatically updates every 15 minutes to provide current pricing information while respecting API rate limits.

## Features

### ✨ Core Features
- **Live Cryptocurrency Prices**: Displays real-time prices for the top 20 cryptocurrencies
- **Auto-Refresh**: Automatically updates every 15 minutes (4 times per hour)
- **Price Change Indicators**: Shows percentage change with color-coded visual indicators
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Sticky Positioning**: Stays visible below the header while scrolling
- **Beautiful UI**: Gradient background with smooth animations

### 📊 Data Points Displayed
- Cryptocurrency symbol (BTC, ETH, etc.)
- Current price (formatted appropriately)
- 24-hour percentage change
- Trending indicators (up/down arrows)
- Last update timestamp

## Implementation Details

### API Integration
- **Provider**: Coinranking API (https://coinranking.com)
- **Endpoint**: `/v2/coins`
- **Parameters**:
  - `limit=20` - Top 20 cryptocurrencies
  - `orderBy=marketCap` - Sorted by market capitalization
  - `orderDirection=desc` - Highest to lowest

### Update Frequency
- **Interval**: 15 minutes (900,000 milliseconds)
- **Reason**: Balances freshness with API rate limits
- **Updates per hour**: 4 times

### Technical Stack
- **React** with TypeScript
- **Lucide React** for icons
- **Tailwind CSS** for styling
- **Vite** for build tooling

## File Structure

```
client/
├── src/
│   ├── components/
│   │   └── CryptoTicker.tsx          # Main ticker component
│   ├── lib/
│   │   └── coinranking.ts            # API service & utilities
│   └── App.tsx                       # Integration point
├── .env                              # API credentials (not in git)
└── .env.example                      # Template for .env file
```

## Setup Instructions

### 1. Environment Configuration
Create a `.env` file in the `client/` directory:

```env
VITE_COINRANKING_API_KEY=your_api_key_here
VITE_COINRANKING_URL=https://api.coinranking.com/v2
```

### 2. Get Your API Key
1. Visit https://developers.coinranking.com/
2. Sign up for a free account
3. Copy your API key
4. Add it to your `.env` file

### 3. Install Dependencies
```bash
cd client
npm install
```

### 4. Run Development Server
```bash
npm run dev
```

## Component Architecture

### CryptoTicker Component
**Location**: `src/components/CryptoTicker.tsx`

**Responsibilities**:
- Fetches cryptocurrency data on mount
- Sets up 15-minute refresh interval
- Manages loading and error states
- Renders responsive UI for desktop and mobile

**Key Features**:
- Desktop: Horizontal scrollable ticker with all 20 coins
- Mobile: Optimized carousel view showing top 10 coins
- Automatic retry on error
- Last update timestamp display

### Coinranking Service
**Location**: `src/lib/coinranking.ts`

**Functions**:
- `fetchTopCoins(limit)` - Fetches top cryptocurrencies
- `formatPrice(price)` - Formats price with appropriate decimals
- `formatChange(change)` - Formats percentage with +/- sign

**TypeScript Types**:
```typescript
interface CryptoCoin {
  uuid: string;
  symbol: string;
  name: string;
  iconUrl: string;
  price: string;
  change: string;
  rank: number;
  color?: string;
}
```

## Design Specifications

### Colors
- **Background**: Gradient from purple-600 to blue-600
- **Positive Change**: Green (green-500/green-100)
- **Negative Change**: Red (red-500/red-100)
- **Border**: purple-700

### Positioning
- **Position**: Sticky, below header
- **Z-Index**: 40 (header is 50)
- **Top Offset**: 64px (4rem - header height)

### Spacing
- **Padding**: Responsive (px-4 sm:px-6 lg:px-12)
- **Max Width**: 1400px
- **Vertical Padding**: 10px (py-2.5)

### Typography
- **Coin Symbol**: font-semibold, text-sm
- **Price**: font-medium, text-sm
- **Change**: font-medium, text-xs
- **Update Time**: text-xs, text-purple-200

## Performance Considerations

### API Rate Limits
- Free tier: 500 requests per month
- With 15-minute updates: ~2,880 requests per month (per user)
- Solution: Updates are client-side, so it's per user session

### Optimization Strategies
1. **Caching**: Data cached in component state
2. **Interval Management**: Proper cleanup on unmount
3. **Error Handling**: Graceful degradation on API failures
4. **Image Loading**: Fallback images for coin icons

### Future Enhancements (Optional)
1. **Supabase Integration**: Store data in Supabase for shared caching
2. **Edge Functions**: Server-side updates to reduce client API calls
3. **WebSocket**: Real-time updates (requires premium API)
4. **User Preferences**: Allow users to select favorite coins

## Troubleshooting

### Common Issues

#### 1. "Failed to fetch crypto prices"
- **Cause**: API key not set or invalid
- **Solution**: Check `.env` file has correct `VITE_COINRANKING_API_KEY`

#### 2. Ticker not visible
- **Cause**: Header z-index conflict
- **Solution**: Ensure header z-index (50) > ticker z-index (40)

#### 3. Updates not happening
- **Cause**: Interval not set correctly
- **Solution**: Check browser console for errors, verify component mounted

#### 4. CORS errors
- **Cause**: API restrictions
- **Solution**: Ensure you're using the correct API endpoint and key

## API Response Example

```json
{
  "status": "success",
  "data": {
    "coins": [
      {
        "uuid": "Qwsogvtv82FCd",
        "symbol": "BTC",
        "name": "Bitcoin",
        "color": "#f7931A",
        "iconUrl": "https://cdn.coinranking.com/bOabBYkcX/bitcoin_btc.svg",
        "price": "43521.45",
        "change": "2.34",
        "rank": 1
      }
    ]
  }
}
```

## Browser Compatibility
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Optimized layout

## License
Part of the Coinity Blog project.

## Support
For issues or questions, please refer to the main project README or create an issue in the repository.

