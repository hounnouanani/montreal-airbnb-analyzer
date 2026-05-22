'use client'

import { useState, useEffect } from 'react'

interface AntData {
  id: string
  x: number
  y: number
  status: 'active' | 'inactive'
  color: string
}

interface AntColonyVisualizationProps {
  filters: {
    neighborhood: string
    minPrice: number
    maxPrice: number
    minAvailability: number
  }
}

export function AntColonyVisualization({ filters }: AntColonyVisualizationProps) {
  const [ants, setAnts] = useState<AntData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Données simulées pour la démo
  const mockAnts: AntData[] = [
    { id: '1', x: 10, y: 20, status: 'active', color: '#FF6B35' },
    { id: '2', x: 30, y: 40, status: 'inactive', color: '#CBD5E1' },
    { id: '3', x: 50, y: 30, status: 'active', color: '#10B981' },
    { id: '4', x: 70, y: 60, status: 'active', color: '#F59E0B' },
    { id: '5', x: 20, y: 70, status: 'inactive', color: '#CBD5E1' },
    { id: '6', x: 80, y: 20, status: 'active', color: '#EF4444' },
    { id: '7', x: 40, y: 80, status: 'active', color: '#3B82F6' },
    { id: '8', x: 60, y: 50, status: 'inactive', color: '#CBD5E1' },
  ]

  useEffect(() => {
    // Simuler mouvement des fourmis
    const interval = setInterval(() => {
      setAnts(prevAnts => 
        prevAnts.map(ant => ({
          ...ant,
          x: Math.max(5, Math.min(95, ant.x + (Math.random() - 0.5) * 10)),
          y: Math.max(5, Math.min(95, ant.y + (Math.random() - 0.5) * 10)),
        }))
      )
    }, 2000)

    // Initialisation
    setTimeout(() => {
      setAnts(mockAnts)
      setIsLoading(false)
    }, 1000)

    return () => clearInterval(interval)
  }, [filters])

  if (isLoading) {
    return (
      <div className="metro-card">
        <h3 className="text-xl font-bold text-metro-blue mb-4">🐜 Fourmis Montréalaises</h3>
        <div className="animate-pulse">
          <div className="h-64 bg-gray-200 rounded-lg mb-4"></div>
          <div className="text-center text-gray-500">Chargement de la colonie...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="metro-card">
      <h3 className="text-xl font-bold text-metro-blue mb-4">🐜 Fourmis Montréalaises</h3>
      
      {/* Zone de visualisation */}
      <div className="relative h-64 bg-gradient-to-br from-green-100 to-yellow-100 rounded-lg border-2 border-dashed border-green-300 overflow-hidden">
        
        {/* Nid (centre de la colonie) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-metro-orange rounded-full flex items-center justify-center text-white font-bold text-xs">
          NID
        </div>
        
        {/* Fourmis */}
        {ants.map((ant) => (
          <div
            key={ant.id}
            className={`absolute w-4 h-4 rounded-full transition-all duration-2000 ant-animation ${
              ant.status === 'active' ? 'animate-pulse' : 'opacity-50'
            }`}
            style={{
              left: `${ant.x}%`,
              top: `${ant.y}%`,
              backgroundColor: ant.color,
              transform: 'translate(-50%, -50%)'
            }}
            title={`Fourmi ${ant.id} - ${ant.status === 'active' ? 'Active' : 'Inactive'}`}
          >
            {/* Petites antennes */}
            <div className="absolute -top-1 -left-1 w-1 h-2 bg-current opacity-70 transform -rotate-45"></div>
            <div className="absolute -top-1 -right-1 w-1 h-2 bg-current opacity-70 transform rotate-45"></div>
          </div>
        ))}
        
        {/* Trajets de fourmis (lignes) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {ants.map((ant, index) => {
            if (index === 0) return null
            const prevAnt = ants[index - 1]
            return (
              <line
                key={`line-${ant.id}`}
                x1={`${prevAnt.x}%`}
                y1={`${prevAnt.y}%`}
                x2={`${ant.x}%`}
                y2={`${ant.y}%`}
                stroke="#D1D5DB"
                strokeWidth="1"
                opacity="0.3"
              />
            )
          })}
        </svg>
      </div>
      
      {/* Légende */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-metro-orange rounded-full animate-pulse"></div>
          <span>Active (disponible)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
          <span>Inactive (occupé)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-metro-blue rounded-full"></div>
          <span>Nid (quartier central)</span>
        </div>
      </div>
      
      <div className="mt-4 p-4 bg-green-50 rounded-lg">
        <p className="text-sm text-green-800">
          🎯 <strong>Concept:</strong> Chaque fourmi représente un logement Airbnb. Les fourmis actives bougent et indiquent 
          les logements disponibles, tandis que les inactives restent stationnaires. Le mouvement montre la dynamique du marché!
        </p>
      </div>
    </div>
  )
}