import { useState } from 'react'
import { useCoins } from '../hooks/useCrypto'
import CoinCard from '../components/CoinCard'
import PriceChart from '../components/PriceChart'

export default function Home() {
  const { coins, loading, error, refetch } = useCoins()
  const [watchlist, setWatchlist] = useState(
    JSON.parse(localStorage.getItem('watchlist')) || []
  )
  const [selectedCoin, setSelectedCoin] = useState(null)

  const toggleWatchlist = (coin) => {
    const exists = watchlist.find(c => c.id === coin.id)
    const updated = exists
      ? watchlist.filter(c => c.id !== coin.id)
      : [...watchlist, coin]
    setWatchlist(updated)
    localStorage.setItem('watchlist', JSON.stringify(updated))
  }

  const isWatched = (coin) => watchlist.some(c => c.id === coin.id)

  if (loading) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">₿</div>
        <p className="text-white text-xl animate-pulse">Loading live prices...</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <p className="text-red-400 text-xl">{error}</p>
        <button
          onClick={refetch}
          className="mt-4 bg-yellow-500 text-black px-6 py-2 rounded-lg font-bold"
        >
          Retry
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-900 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Live Crypto Prices</h1>
            <p className="text-gray-400 mt-1">Top 20 coins by market cap • Auto updates every 60s</p>
          </div>
          <button
            onClick={refetch}
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold transition"
          >
            🔄 Refresh
          </button>
        </div>

        {selectedCoin && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white text-xl font-bold">{selectedCoin.name} Chart</h2>
              <button
                onClick={() => setSelectedCoin(null)}
                className="text-gray-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <PriceChart coinId={selectedCoin.id} />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coins.map(coin => (
            <div
              key={coin.id}
              onClick={() => setSelectedCoin(coin)}
              className="cursor-pointer"
            >
              <CoinCard
                coin={coin}
                onWatchlist={toggleWatchlist}
                isWatched={isWatched(coin)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}