'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Home, Calendar, DollarSign, MapPin } from 'lucide-react'

interface StatsPanelProps {}

export function StatsPanel() {
  const [stats, setStats] = useState({
    totalListings: 0,
    avgAvailability: 0,
    avgPrice: 0,
    neighborhoodsCount: 0
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simuler chargement des statistiques
    setTimeout(() => {
      setStats({
        totalListings: 967,
        avgAvailability: 68,
        avgPrice: 67,
        neighborhoodsCount: 15
      })
      setIsLoading(false)
    }, 1000)
  }, [])

  if (isLoading) {
    return (
      <div className="metro-card">
        <h3 className="text-lg font-bold text-metro-blue mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Statistiques
        </h3>
        <div className="animate-pulse space-y-3">
          {[1,2,3,4].map((i) => (
            <div key={i} className="h-16 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    )
  }

  const statsItems = [
    {
      icon: Home,
      label: 'Total logements',
      value: stats.totalListings.toLocaleString(),
      color: 'text-metro-orange',
      bgColor: 'bg-orange-100'
    },
    {
      icon: Calendar,
      label: 'Moyenne jours ouverts',
      value: `${stats.avgAvailability}`,
      color: 'text-metro-blue',
      bgColor: 'bg-blue-100'
    },
    {
      icon: DollarSign,
      label: 'Prix moyen/nuit',
      value: `$${stats.avgPrice}`,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: MapPin,
      label: 'Quartiers couverts',
      value: stats.neighborhoodsCount.toString(),
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  return (
    <div className="metro-card">
      <h3 className="text-lg font-bold text-metro-blue mb-4 flex items-center gap-2">
        <TrendingUp className="w-4 h-4" />
        Statistiques
      </h3>
      
      <div className="space-y-3">
        {statsItems.map((item, index) => {
          const IconComponent = item.icon
          return (
            <div key={index} className={`p-3 rounded-lg ${item.bgColor} border border-opacity-20`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <IconComponent className={`w-5 h-5 ${item.color}`} />
                  <div>
                    <div className={`text-lg font-bold ${item.color}`}>{item.value}</div>
                    <div className="text-xs text-gray-600">{item.label}</div>
                  </div>
                </div>
                <div className={`w-2 h-8 ${item.color.replace('text-', 'bg-')} rounded-full`}></div>
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Graphique simple */}
      <div className="mt-4">
        <div className="text-xs text-gray-600 mb-2">Disponibilité moyenne</div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
          <div 
            className="bg-metro-blue h-2 rounded-full transition-all duration-500"
            style={{ width: `${(stats.avgAvailability / 365) * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>0%</span>
          <span>{Math.round((stats.avgAvailability / 365) * 100)}%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  )
}