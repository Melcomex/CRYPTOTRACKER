import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  const isActive = (path) =>
    location.pathname === path
      ? 'text-yellow-400 font-bold'
      : 'text-gray-300 hover:text-white'

  return (
    <nav className="bg-gray-900 border-b border-gray-700 px-8 py-4 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2">
        <span className="text-2xl">₿</span>
        <span className="text-xl font-bold text-white">CryptoTracker</span>
      </Link>
      <div className="flex gap-6 text-sm">
        <Link to="/" className={isActive('/')}>🏠 Home</Link>
        <Link to="/search" className={isActive('/search')}>🔍 Search</Link>
        <Link to="/watchlist" className={isActive('/watchlist')}>⭐ Watchlist</Link>
      </div>
    </nav>
  )
}