import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Vérifier la connexion à Supabase
    const { supabase } = await import('@/lib/supabase')
    
    // Test simple de connexion
    const { data, error } = await supabase
      .from('listings')
      .select('id')
      .limit(1)

    if (error) {
      return NextResponse.json(
        { status: 'error', message: 'Database connection failed', error: error.message },
        { status: 503 }
      )
    }

    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'montreal-airbnb-analyzer',
      version: process.env.npm_package_version || '1.0.0',
      database: 'connected',
      features: {
        visualizations: ['metro', 'heartbeat', 'ants', 'weather'],
        data_source: 'InsideAirbnb',
        city: 'Montreal'
      }
    })
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Health check failed', error: String(error) },
      { status: 500 }
    )
  }
}