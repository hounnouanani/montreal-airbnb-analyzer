import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['api.mapbox.com', 'localhost'],
  },
  env: {
    // Supabase
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    
    // Mapbox
    NEXT_PUBLIC_MAPBOX_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_TOKEN,
    
    // Nanobanana
    NANOBANANA_API_KEY: process.env.NANOBANANA_API_KEY,
    
    // Render
    RENDER_API_KEY: process.env.RENDER_API_KEY,
  }
}

export default nextConfig