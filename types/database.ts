// Types TypeScript pour Supabase
export interface Database {
  public: {
    Tables: {
      listings: {
        Row: {
          id: string
          name: string
          host_name: string
          neighbourhood: string
          latitude: number
          longitude: number
          room_type: string
          price: number
          minimum_nights: number
          number_of_reviews: number
          last_review: string | null
          reviews_per_month: number | null
          calculated_host_listings_count: number
          availability_365: number
          neighborhood_id: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          host_name: string
          neighbourhood: string
          latitude: number
          longitude: number
          room_type: string
          price: number
          minimum_nights: number
          number_of_reviews: number
          last_review?: string | null
          reviews_per_month?: number | null
          calculated_host_listings_count: number
          availability_365: number
          neighborhood_id: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          host_name?: string
          neighbourhood?: string
          latitude?: number
          longitude?: number
          room_type?: string
          price?: number
          minimum_nights?: number
          number_of_reviews?: number
          last_review?: string | null
          reviews_per_month?: number | null
          calculated_host_listings_count?: number
          availability_365?: number
          neighborhood_id?: number
          created_at?: string
          updated_at?: string
        }
      }
      neighborhoods: {
        Row: {
          id: number
          name: string
          borough: string
          latitude: number
          longitude: number
          created_at: string
        }
        Insert: {
          id?: number
          name: string
          borough: string
          latitude: number
          longitude: number
          created_at?: string
        }
        Update: {
          id?: number
          name?: string
          borough?: string
          latitude?: number
          longitude?: number
          created_at?: string
        }
      }
      availability: {
        Row: {
          listing_id: string
          availability_365: number
          availability_30: number
          availability_60: number
          availability_90: number
          updated_at: string
        }
        Insert: {
          listing_id: string
          availability_365: number
          availability_30: number
          availability_60: number
          availability_90: number
          updated_at?: string
        }
        Update: {
          listing_id?: string
          availability_365?: number
          availability_30?: number
          availability_60?: number
          availability_90?: number
          updated_at?: string
        }
      }
    }
    Functions: {
      get_statistics: {
        Args: {}
        Returns: {
          total_listings: number
          avg_price: number
          avg_availability: number
          neighborhoods_count: number
        }
      }
      get_heartbeat_data: {
        Args: {}
        Returns: {
          neighborhood: string
          pulse_rate: number
          intensity: number
          color: string
        }[]
      }
      get_ant_colony_data: {
        Args: {}
        Returns: {
          id: string
          x: number
          y: number
          status: 'active' | 'inactive'
          color: string
        }[]
      }
    }
  }
}