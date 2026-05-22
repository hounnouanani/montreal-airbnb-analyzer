import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Helper functions pour l'application
export const getListings = async (filters?: {
  neighborhood?: string
  minPrice?: number
  maxPrice?: number
  minAvailability?: number
}) => {
  let query = supabase
    .from('listings')
    .select(`
      *, 
      availability!inner(*),
      neighborhoods!inner(*)
    `)

  if (filters?.neighborhood) {
    query = query.eq('neighborhoods.name', filters.neighborhood)
  }
  if (filters?.minPrice) {
    query = query.gte('price', filters.minPrice)
  }
  if (filters?.maxPrice) {
    query = query.lte('price', filters.maxPrice)
  }
  if (filters?.minAvailability) {
    query = query.gte('availability.availability_365', filters.minAvailability)
  }

  return await query
}

export const getNeighborhoods = async () => {
  return await supabase
    .from('neighborhoods')
    .select('*')
    .order('name')
}

export const getStatistics = async () => {
  return await supabase
    .rpc('get_statistics')
}

// Fonctions pour les visualisations créatives
export const getHeartBeatData = async () => {
  return await supabase
    .rpc('get_heartbeat_data')
}

export const getAntColonyData = async () => {
  return await supabase
    .rpc('get_ant_colony_data')
}