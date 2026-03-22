import { useState } from 'react'
import { useCoins } from '../hooks/useCrypto'
import CoinCard from '../components/CoinCard'

export default function Search() {
  const { coins, loading } = useCoins()
  const [query, setQuery] = useState('')
  const [watchlist, setWatchlist] = useState(
    JSON.parse(localStorage.getItem('watchlist')) || []
  )

  const filtered = coins.filter(coin =>
    coin.name.toLowerCase().includes(query.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(query.toLowerCase())
  )

  const toggleWatchlist = (coin) => {
    const exists = watchlist.find(c => c.id === coin.id)
    const updated = exists
      ? watchlist.filter(c => c.id !== coin.id)
      : [...watchlist, coin]
    setWatchlist(updated)
    localStorage.setItem('watchlist', JSON.stringify(updated))
  }

  const isWatched = (coin) => watchlist.some(c => c.id === coin.id)

  return (
    <div className="min-h-screen bg-gray-900 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6">🔍 Search Coins</h1>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search by name or symbol (e.g. Bitcoin, BTC)"
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-xl px-5 py-3 text-lg focus:outline-none focus:border-yellow-500 mb-8"
        />
        {loading ? (
          <p className="text-gray-400 animate-pulse">Loading coins...</p>
        ) : (
          <>
            <p className="text-gray-400 mb-4">{filtered.length} results found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filtered.map(coin => (
                <CoinCard
                  key={coin.id}
                  coin={coin}
                  onWatchlist={toggleWatchlist}
                  isWatched={isWatched(coin)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}