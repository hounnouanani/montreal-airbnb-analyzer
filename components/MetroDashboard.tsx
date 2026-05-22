'use client'

import { useState, useEffect } from 'react'
import { Train, MapPin, Calendar, DollarSign, Home, TrendingUp } from 'lucide-react'

interface MetroData {
  line: string
  neighborhood: string
  listings_count: number
  avg_availability: number
  avg_price: number
  status: 'high' | 'medium' | 'low'
}

interface MetroDashboardProps {
  filters: {
    neighborhood: string
    minPrice: number
    maxPrice: number
    minAvailability: number
  }
}

export function MetroDashboard({ filters }: MetroDashboardProps) {
  const [metroData, setMetroData] = useState<MetroData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Données simulées style métro de Montréal
  const mockMetroData: MetroData[] = [
    {
      line: 'Ligne Orange - Vieux-Montréal',
      neighborhood: 'Vieux-Montréal',
      listings_count: 234,
      avg_availability: 85,
      avg_price: 89,
      status: 'high'
    },
    {
      line: 'Ligne Verte - Plateau',
      neighborhood: 'Plateau Mont-Royal',
      listings_count: 156,
      avg_availability: 65,
      avg_price: 45,
      status: 'medium'
    },
    {
      line: 'Ligne Bleue - Mile End',
      neighborhood: 'Mile End',
      listings_count: 98,
      avg_availability: 45,
      avg_price: 52,
      status: 'low'
    },
    {
      line: 'Ligne Orange - Centre-Ville',
      neighborhood: 'Centre-Ville',
      listings_count: 312,
      avg_availability: 78,
      avg_price: 95,
      status: 'high'
    },
    {
      line: 'Ligne Verte - Rosemont',
      neighborhood: 'Rosemont',
      listings_count: 67,
      avg_availability: 35,
      avg_price: 38,
      status: 'low'
    },
  ]

  const lineColors = {
    'Ligne Orange': 'bg-orange-500',
    'Ligne Verte': 'bg-green-500',
    'Ligne Bleue': 'bg-blue-500',
    'Ligne Jaune': 'bg-yellow-500',
  }

  const statusColors = {
    high: 'bg-red-100 text-red-800 border-red-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-green-100 text-green-800 border-green-200',
  }

  useEffect(() => {
    // Simuler chargement
    setTimeout(() => {
      setMetroData(mockMetroData)
      setIsLoading(false)
    }, 800)
  }, [filters])

  if (isLoading) {
    return (
      <div className="metro-card">
        <h3 className="text-xl font-bold text-metro-blue mb-4 flex items-center gap-2">
          <Train className="w-5 h-5" />
          Metro Dashboard
        </h3>
        <div className="animate-pulse">
          <div className="space-y-4">
            {[1,2,3,4,5].map((i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header du dashboard */}
      <div className="metro-card">
        <h3 className="text-xl font-bold text-metro-blue mb-4 flex items-center gap-2">
          <Train className="w-5 h-5" />
          Metro Dashboard - Disponibilités par Ligne
        </h3>
        
        {/* Ligne de métro stylée */}
        <div className="flex items-center mb-4">
          <div className="flex-1 h-1 bg-gradient-to-r from-metro-orange via-metro-blue to-metro-green rounded-full"></div>
          <div className="mx-2 text-metro-blue font-bold">🗻</div>
          <div className="flex-1 h-1 bg-gradient-to-r from-metro-blue to-metro-green rounded-full"></div>
        </div>
        
        <p className="text-gray-600 text-sm">
          Visualisez les disponibilités Airbnb comme le plan du métro de Montréal. 
          Chaque ligne représente un quartier avec son niveau d'activité.
        </p>
      </div>

      {/* Stations/Lignes */}
      {metroData.map((station, index) => (
        <div key={station.line} className="metro-card relative overflow-hidden">
          {/* Ligne de métro sur le côté */}
          <div className={`absolute left-0 top-0 bottom-0 w-2 ${lineColors[station.line.split(' -')[0] as keyof typeof lineColors] || 'bg-gray-400'}`}></div>
          
          <div className="ml-6">
            {/* Header de la station */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${lineColors[station.line.split(' -')[0] as keyof typeof lineColors] || 'bg-gray-400'}`}>
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{station.line}</h4>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {station.neighborhood}
                  </p>
                </div>
              </div>
              
              <div className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[station.status]}`}>
                {station.status === 'high' ? 'Très actif' : 
                 station.status === 'medium' ? 'Actif' : 'Calme'}
              </div>
            </div>
            
            {/* Stats de la station */}
            <div className="grid grid-cols-3 gap-4 mb-3">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Home className="w-4 h-4 text-metro-orange" />
                  <span className="text-lg font-bold text-gray-800">{station.listings_count}</span>
                </div>
                <p className="text-xs text-gray-500">Logements</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Calendar className="w-4 h-4 text-metro-blue" />
                  <span className="text-lg font-bold text-gray-800">{station.avg_availability}</span>
                </div>
                <p className="text-xs text-gray-500">Jours/année</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <DollarSign className="w-4 h-4 text-green-500" />
                  <span className="text-lg font-bold text-gray-800">${station.avg_price}</span>
                </div>
                <p className="text-xs text-gray-500">Prix moyen/nuit</p>
              </div>
            </div>
            
            {/* Barre de progression */}
            <div className="relative">
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div 
                  className="bg-metro-orange h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(station.avg_availability / 365) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>0 jours</span>
                <span className="font-medium">{station.avg_availability} jours ouverts</span>
                <span>365 jours</span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Résumé global */}
      <div className="metro-card">
        <h4 className="font-bold text-metro-blue mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Résumé Global
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-metro-orange bg-opacity-10 rounded-lg">
            <div className="text-2xl font-bold text-metro-orange">{metroData.reduce((sum, s) => sum + s.listings_count, 0)}</div>
            <div className="text-sm text-gray-600">Total logements</div>
          </div>
          
          <div className="text-center p-4 bg-metro-blue bg-opacity-10 rounded-lg">
            <div className="text-2xl font-bold text-metro-blue">
              {Math.round(metroData.reduce((sum, s) => sum + s.avg_availability, 0) / metroData.length)}
            </div>
            <div className="text-sm text-gray-600">Moyenne jours ouverts</div>
          </div>
          
          <div className="text-center p-4 bg-green-500 bg-opacity-10 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              ${Math.round(metroData.reduce((sum, s) => sum + s.avg_price, 0) / metroData.length)}
            </div>
            <div className="text-sm text-gray-600">Prix moyen/nuit</div>
          </div>
        </div>
      </div>
    </div>
  )
}