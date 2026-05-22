'use client'

import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'

interface HeartBeatData {
  neighborhood: string
  pulse_rate: number
  intensity: number
  color: string
}

interface HeartBeatVisualizationProps {
  filters: {
    neighborhood: string
    minPrice: number
    maxPrice: number
    minAvailability: number
  }
}

export function HeartBeatVisualization({ filters }: HeartBeatVisualizationProps) {
  const [heartBeatData, setHeartBeatData] = useState<HeartBeatData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Données simulées pour la démo - sera remplacé par appel API réel
  const mockData: HeartBeatData[] = [
    { neighborhood: 'Vieux-Montréal', pulse_rate: 85, intensity: 0.8, color: '#EF4444' },
    { neighborhood: 'Plateau Mont-Royal', pulse_rate: 72, intensity: 0.6, color: '#F59E0B' },
    { neighborhood: 'Mile End', pulse_rate: 65, intensity: 0.5, color: '#10B981' },
    { neighborhood: 'Centre-Ville', pulse_rate: 90, intensity: 0.9, color: '#DC2626' },
    { neighborhood: 'Rosemont', pulse_rate: 45, intensity: 0.3, color: '#3B82F6' },
  ]

  useEffect(() => {
    // Simuler chargement données
    const timer = setTimeout(() => {
      setHeartBeatData(mockData)
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [filters])

  if (isLoading) {
    return (
      <div className="metro-card">
        <h3 className="text-xl font-bold text-metro-blue mb-4 flex items-center gap-2">
          <Heart className="heart-pulse" />
          Battement de Cœur des Quartiers
        </h3>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="metro-card">
      <h3 className="text-xl font-bold text-metro-blue mb-4 flex items-center gap-2">
        <Heart className="heart-pulse" />
        Battement de Cœur des Quartiers
      </h3>
      
      <div className="space-y-4">
        {heartBeatData.map((data, index) => (
          <div key={data.neighborhood} className="relative">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-700">{data.neighborhood}</span>
              <span className="text-sm text-gray-500">{data.pulse_rate} bpm</span>
            </div>
            
            {/* Barre de pulsation */}
            <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="absolute left-0 top-0 h-full rounded-full heart-pulse transition-all duration-300"
                style={{ 
                  width: `${data.intensity * 100}%`,
                  backgroundColor: data.color,
                  animationDelay: `${index * 0.2}s`
                }}
              />
              
              {/* Effet de pulsation */}
              <div 
                className="absolute h-full w-4 rounded-full opacity-70"
                style={{ 
                  backgroundColor: data.color,
                  left: `${data.intensity * 100}%`,
                  animation: 'pulse-heart 2s infinite',
                  animationDelay: `${index * 0.2}s`
                }}
              />
            </div>
            
            {/* Indicateur de disponibilité */}
            <div className="mt-1 text-xs text-gray-500">
              {data.intensity > 0.7 ? '🔴 Forte activité' : 
               data.intensity > 0.4 ? '🟡 Activité modérée' : 
               '🟢 Faible activité'}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          💡 <strong>Astuce:</strong> Plus le battement est rapide et intense, plus le quartier a d'activité Airbnb. 
          Utilisez cette information pour identifier les zones à forte concentration touristique.
        </p>
      </div>
    </div>
  )
}