'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, MapPin, DollarSign, Calendar } from 'lucide-react'

interface FilterPanelProps {
  filters: {
    neighborhood: string
    minPrice: number
    maxPrice: number
    minAvailability: number
  }
  setFilters: (filters: any) => void
}

export function FilterPanel({ filters, setFilters }: FilterPanelProps) {
  const [neighborhoods, setNeighborhoods] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Données simulées des quartiers de Montréal
  const mockNeighborhoods = [
    'Vieux-Montréal',
    'Plateau Mont-Royal', 
    'Mile End',
    'Centre-Ville',
    'Rosemont',
    'Outremont',
    'Hochelaga-Maisonneuve',
    'Griffintown',
    'Little Burgundy',
    'Saint-Henri'
  ]

  useEffect(() => {
    // Simuler chargement
    setTimeout(() => {
      setNeighborhoods(mockNeighborhoods)
      setIsLoading(false)
    }, 500)
  }, [])

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev: any) => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters({
      neighborhood: '',
      minPrice: 0,
      maxPrice: 1000,
      minAvailability: 0
    })
  }

  if (isLoading) {
    return (
      <div className="metro-card">
        <h3 className="text-lg font-bold text-metro-blue mb-4 flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Filtres
        </h3>
        <div className="animate-pulse space-y-3">
          <div className="h-10 bg-gray-200 rounded"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="metro-card">
      <h3 className="text-lg font-bold text-metro-blue mb-4 flex items-center gap-2">
        <Filter className="w-4 h-4" />
        Filtres
      </h3>
      
      <div className="space-y-4">
        {/* Filtre par quartier */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Quartier
          </label>
          <select
            value={filters.neighborhood}
            onChange={(e) => handleFilterChange('neighborhood', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-metro-orange focus:border-transparent"
          >
            <option value="">Tous les quartiers</option>
            {neighborhoods.map((neighborhood) => (
              <option key={neighborhood} value={neighborhood}>
                {neighborhood}
              </option>
            ))}
          </select>
        </div>

        {/* Filtre par prix */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <DollarSign className="w-4 h-4 inline mr-1" />
            Gamme de prix
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', parseInt(e.target.value) || 0)}
              className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-metro-orange focus:border-transparent"
              min="0"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value) || 1000)}
              className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-metro-orange focus:border-transparent"
              min="0"
            />
          </div>
        </div>

        {/* Filtre par disponibilité */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Disponibilité minimum
          </label>
          <input
            type="range"
            min="0"
            max="365"
            value={filters.minAvailability}
            onChange={(e) => handleFilterChange('minAvailability', parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0 jours</span>
            <span className="font-medium">{filters.minAvailability} jours</span>
            <span>365 jours</span>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={resetFilters}
            className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Réinitialiser
          </button>
          <button
            onClick={() => console.log('Appliquer filtres:', filters)}
            className="flex-1 px-4 py-2 text-sm bg-metro-orange text-white rounded-md hover:bg-metro-blue transition-colors"
          >
            Appliquer
          </button>
        </div>
      </div>
    </div>
  )
}