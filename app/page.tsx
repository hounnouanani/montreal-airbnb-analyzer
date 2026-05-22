'use client'

import { useState, useEffect } from 'react'
import { HeartBeatVisualization } from '@/components/HeartBeatVisualization'
import { AntColonyVisualization } from '@/components/AntColonyVisualization'
import { WeatherVisualization } from '@/components/WeatherVisualization'
import { MetroDashboard } from '@/components/MetroDashboard'
import { FilterPanel } from '@/components/FilterPanel'
import { StatsPanel } from '@/components/StatsPanel'
import { Header } from '@/components/Header'

export default function Home() {
  const [activeVisualization, setActiveVisualization] = useState('metro')
  const [filters, setFilters] = useState({
    neighborhood: '',
    minPrice: 0,
    maxPrice: 1000,
    minAvailability: 0
  })

  const visualizations = [
    { id: 'metro', name: 'Metro Dashboard', component: MetroDashboard },
    { id: 'heartbeat', name: 'Battement de Cœur', component: HeartBeatVisualization },
    { id: 'ants', name: 'Fourmis Montréalaises', component: AntColonyVisualization },
    { id: 'weather', name: 'Météo des Locations', component: WeatherVisualization }
  ]

  const ActiveComponent = visualizations.find(v => v.id === activeVisualization)?.component || MetroDashboard

  return (
    <div className="min-h-screen bg-gradient-to-br from-metro-blue via-white to-autumn-orange">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Sélecteur de visualisation */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-metro-blue mb-4">Choisissez votre vue</h2>
          <div className="flex flex-wrap gap-4">
            {visualizations.map((viz) => (
              <button
                key={viz.id}
                onClick={() => setActiveVisualization(viz.id)}
                className={`metro-button ${
                  activeVisualization === viz.id 
                    ? 'bg-metro-orange' 
                    : 'bg-gray-500 hover:bg-gray-600'
                }`}
              >
                {viz.name}
              </button>
            ))}
          </div>
        </div>

        {/* Panneaux latéraux */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-1">
            <FilterPanel filters={filters} setFilters={setFilters} />
          </div>
          
          <div className="lg:col-span-2">
            <ActiveComponent filters={filters} />
          </div>
          
          <div className="lg:col-span-1">
            <StatsPanel />
          </div>
        </div>

        {/* Section d'information */}
        <div className="metro-card">
          <h3 className="text-xl font-bold text-metro-blue mb-4">
            À propos de Montréal Airbnb Analyzer
          </h3>
          <p className="text-gray-700 mb-4">
            Cette application innovante vous permet de visualiser les disponibilités des logements 
            Airbnb à Montréal de manière créative et intuitive. Choisissez parmi nos visualisations 
            uniques : le Metro Dashboard, le Battement de Cœur des quartiers, les Fourmis Montréalaises 
            ou la Météo des Locations.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-metro-orange text-white px-4 py-2 rounded-full text-sm">
              🗻 Made in Montréal
            </div>
            <div className="bg-spring-green text-white px-4 py-2 rounded-full text-sm">
              📊 Données temps réel
            </div>
            <div className="bg-autumn-orange text-white px-4 py-2 rounded-full text-sm">
              🆓 100% Gratuit
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}