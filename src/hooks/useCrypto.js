import { useState, useEffect } from 'react'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY
const BASE_URL = 'https://api.coingecko.com/api/v3'

export function useCoins() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchCoins = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/coins/markets`, {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: 20,
          page: 1,
          sparkline: false
        },
        headers: { 'x-cg-demo-api-key': API_KEY }
      })
      setCoins(res.data)
      setError(null)
    } catch {
      setError('Failed to fetch crypto data!')
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchCoins()
    const interval = setInterval(fetchCoins, 60000)
    return () => clearInterval(interval)
  }, [])

  return { coins, loading, error, refetch: fetchCoins }
}

export function useCoinChart(coinId) {
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!coinId) return
    const fetchChart = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/coins/${coinId}/market_chart`, {
          params: { vs_currency: 'usd', days: 7 },
          headers: { 'x-cg-demo-api-key': API_KEY }
        })
        const formatted = res.data.prices.map(([timestamp, price]) => ({
          date: new Date(timestamp).toLocaleDateString(),
          price: parseFloat(price.toFixed(2))
        }))
        setChartData(formatted)
      } catch {
        console.error('Chart fetch failed')
      }
      setLoading(false)
    }
    fetchChart()
  }, [coinId])

  return { chartData, loading }
}