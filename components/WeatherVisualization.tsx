'use client'

import { useState, useEffect } from 'react'
import { Cloud, Sun, CloudRain, CloudSnow, Wind } from 'lucide-react'

interface WeatherData {
  neighborhood: string
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'windy'
  intensity: number
  availability_rate: number
  temperature: number
}

interface WeatherVisualizationProps {
  filters: {
    neighborhood: string
    minPrice: number
    maxPrice: number
    minAvailability: number
  }
}

export function WeatherVisualization({ filters }: WeatherVisualizationProps) {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Données simulées - météo selon disponibilité
  const mockWeatherData: WeatherData[] = [
    { 
      neighborhood: 'Vieux-Montréal', 
      condition: 'sunny', 
      intensity: 0.9, 
      availability_rate: 85,
      temperature: 25
    },
    { 
      neighborhood: 'Plateau Mont-Royal', 
      condition: 'cloudy', 
      intensity: 0.6, 
      availability_rate: 65,
      temperature: 20
    },
    { 
      neighborhood: 'Mile End', 
      condition: 'rainy', 
      intensity: 0.3, 
      availability_rate: 35,
      temperature: 15
    },
    { 
      neighborhood: 'Centre-Ville', 
      condition: 'sunny', 
      intensity: 0.8, 
      availability_rate: 78,
      temperature: 23
    },
    { 
      neighborhood: 'Rosemont', 
      condition: 'windy', 
      intensity: 0.4, 
      availability_rate: 45,
      temperature: 18
    },
  ]

  const weatherIcons = {
    sunny: Sun,
    cloudy: Cloud,
    rainy: CloudRain,
    snowy: CloudSnow,
    windy: Wind,
  }

  const weatherColors = {
    sunny: 'from-yellow-200 to-orange-200',
    cloudy: 'from-gray-200 to-gray-300',
    rainy: 'from-blue-200 to-blue-300',
    snowy: 'from-blue-100 to-white',
    windy: 'from-green-200 to-teal-200',
  }

  useEffect(() => {
    // Simuler chargement
    const timer = setTimeout(() => {
      setWeatherData(mockWeatherData)
      setIsLoading(false)
    }, 1200)

    return () => clearTimeout(timer)
  }, [filters])

  if (isLoading) {
    return (
      <div className="metro-card">
        <h3 className="text-xl font-bold text-metro-blue mb-4">🌤️ Météo des Locations</h3>
        <div className="animate-pulse">
          <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
          <div className="text-center text-gray-500">Prévision météo en cours...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="metro-card">
      <h3 className="text-xl font-bold text-metro-blue mb-4">🌤️ Météo des Locations</h3>
      
      {/* Carte météo globale */}
      <div className="mb-6 p-6 bg-gradient-to-r from-blue-400 to-blue-500 rounded-lg text-white text-center">
        <div className="flex items-center justify-center gap-4 mb-2">
          <Sun className="w-12 h-12 animate-pulse" />
          <div>
            <div className="text-3xl font-bold">Montréal</div>
            <div className="text-lg">Saison touristique active</div>
          </div>
        </div>
        <div className="text-sm opacity-90">
          Conditions favorables aux locations - 72% de disponibilité globale
        </div>
      </div>

      {/* Prévisions par quartier */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {weatherData.map((data) => {
          const IconComponent = weatherIcons[data.condition]
          
          return (
            <div 
              key={data.neighborhood}
              className={`p-4 rounded-lg bg-gradient-to-br ${weatherColors[data.condition]} border-2 border-white shadow-lg hover:shadow-xl transition-all duration-300 weather-animation`}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-gray-800">{data.neighborhood}</h4>
                <IconComponent className="w-8 h-8 text-gray-600" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Disponibilité:</span>
                  <span className="font-bold text-gray-800">{data.availability_rate}%</span>
                </div>
                
                <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${data.availability_rate}%`,
                      backgroundColor: data.condition === 'sunny' ? '#F59E0B' :
                                      data.condition === 'cloudy' ? '#6B7280' :
                                      data.condition === 'rainy' ? '#3B82F6' :
                                      data.condition === 'snowy' ? '#E5E7EB' :
                                      '#10B981'
                    }}
                  />
                </div>
                
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Temp: {data.temperature}°C</span>
                  <span>Intensité: {Math.round(data.intensity * 100)}%</span>
                </div>
              </div>
              
              {/* Message contextuel */}
              <div className="mt-3 text-xs text-gray-600 bg-white bg-opacity-50 rounded px-2 py-1">
                {data.condition === 'sunny' && '☀️ Conditions idéales - Beaucoup de choix'}
                {data.condition === 'cloudy' && '☁️ Conditions moyennes - Sélection raisonnable'}
                {data.condition === 'rainy' && '🌧️ Conditions difficiles - Peu de disponibilités'}
                {data.condition === 'snowy' && '❄️ Conditions hivernales - Marché ralenti'}
                {data.condition === 'windy' && '💨 Conditions changeantes - Marché volatile'}
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Légende météo */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-bold text-blue-800 mb-2">Légende météo des locations:</h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-yellow-500" />
            <span>☀️ Très disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-gray-500" />
            <span>☁️ Disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <CloudRain className="w-4 h-4 text-blue-500" />
            <span>🌧️ Peu disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <CloudSnow className="w-4 h-4 text-blue-300" />
            <span>❄️ Très peu disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-green-500" />
            <span>💨 Volatile</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
        <p className="text-sm text-yellow-800">
          🌟 <strong>Concept innovant:</strong> La météo des locations traduit les données d' disponibilité en 
          conditions météorologiques intuitives. Plus il fait "beau", plus il y a de disponibilités!
        </p>
      </div>
    </div>
  )
}