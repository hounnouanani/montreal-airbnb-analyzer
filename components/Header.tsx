'use client'

import { useState } from 'react'
import { Train, MapPin, Heart, Cloud, Menu, X } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Metro', href: '#', icon: Train },
    { name: 'Fourmis', href: '#', icon: MapPin },
    { name: 'Cœur', href: '#', icon: Heart },
    { name: 'Météo', href: '#', icon: Cloud },
  ]

  return (
    <header className="bg-white shadow-lg border-b-4 border-metro-orange">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-metro-orange rounded-full flex items-center justify-center">
              <Train className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-metro-blue">Montréal Airbnb Analyzer</h1>
              <p className="text-xs text-gray-600">Visualisez l'impact Airbnb à Montréal</p>
            </div>
          </div>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => {
              const IconComponent = item.icon
              return (
                <button
                  key={item.name}
                  className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-metro-orange transition-colors rounded-md hover:bg-gray-100"
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.name}</span>
                </button>
              )
            })}
          </nav>

          {/* Menu mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-metro-orange hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => {
                const IconComponent = item.icon
                return (
                  <button
                    key={item.name}
                    className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:text-metro-orange transition-colors rounded-md hover:bg-gray-100"
                  >
                    <IconComponent className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Ligne de métro décorative */}
        <div className="h-1 bg-gradient-to-r from-metro-orange via-metro-blue to-metro-green rounded-full mt-2"></div>
      </div>
    </header>
  )
}