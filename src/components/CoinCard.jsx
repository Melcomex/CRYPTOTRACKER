export default function CoinCard({ coin, onWatchlist, isWatched }) {
  const isPositive = coin.price_change_percentage_24h >= 0

  return (
    <div className="bg-gray-800 rounded-2xl p-5 hover:bg-gray-750 transition border border-gray-700 hover:border-yellow-500">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <img src={coin.image} alt={coin.name} className="w-10 h-10" />
          <div>
            <h3 className="text-white font-bold">{coin.name}</h3>
            <span className="text-gray-400 text-sm uppercase">{coin.symbol}</span>
          </div>
        </div>
        <button
          onClick={() => onWatchlist(coin)}
          className="text-xl hover:scale-110 transition"
        >
          {isWatched ? '⭐' : '☆'}
        </button>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-white text-xl font-bold">
          ${coin.current_price.toLocaleString()}
        </span>
        <span className={`text-sm font-semibold px-2 py-1 rounded-lg ${
          isPositive ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'
        }`}>
          {isPositive ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
        </span>
      </div>
      <div className="mt-3 text-gray-400 text-xs">
        Market Cap: ${(coin.market_cap / 1e9).toFixed(2)}B
      </div>
    </div>
  )
}