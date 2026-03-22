import { useState } from 'react'
import CoinCard from '../components/CoinCard'

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState(
    JSON.parse(localStorage.getItem('watchlist')) || []
  )

  const removeFromWatchlist = (coin) => {
    const updated = watchlist.filter(c => c.id !== coin.id)
    setWatchlist(updated)
    localStorage.setItem('watchlist', JSON.stringify(updated))
  }

  return (
    <div className="min-h-screen bg-gray-900 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">⭐ My Watchlist</h1>
        <p className="text-gray-400 mb-8">Your saved cryptocurrencies</p>

        {watchlist.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">☆</div>
            <p className="text-gray-400 text-xl">No coins in your watchlist yet!</p>
            <p className="text-gray-500 mt-2">Go to Home and click ☆ on any coin to add it</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {watchlist.map(coin => (
              <CoinCard
                key={coin.id}
                coin={coin}
                onWatchlist={removeFromWatchlist}
                isWatched={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}