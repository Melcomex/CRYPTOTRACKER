import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useCoinChart } from '../hooks/useCrypto'

export default function PriceChart({ coinId }) {
  const { chartData, loading } = useCoinChart(coinId)

  if (loading) return <div className="text-gray-400 text-center py-8">Loading chart...</div>

  return (
    <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
      <h3 className="text-white font-bold mb-4">7 Day Price Trend</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <XAxis dataKey="date" tick={{ fill: '#9CA3AF', fontSize: 10 }} />
          <YAxis tick={{ fill: '#9CA3AF', fontSize: 10 }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
            labelStyle={{ color: '#F9FAFB' }}
            itemStyle={{ color: '#FBBF24' }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#FBBF24"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}