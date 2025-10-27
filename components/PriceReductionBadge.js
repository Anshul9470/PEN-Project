// components/PriceReductionBadge.js
import { TrendingDown } from 'lucide-react'
import '@/styles/badge.css'

export default function PriceReductionBadge({ reduction }) {
  if (!reduction || reduction <= 0) return null

  return (
    <div className="badge badge-pulse" aria-label={`Price reduced by ${reduction}%`}>
      <TrendingDown size={16} className="icon" />
      <span>{reduction}% OFF</span>
    </div>
  )
}

