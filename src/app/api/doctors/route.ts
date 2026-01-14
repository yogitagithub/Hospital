import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  const { data, error } = await supabase
    .from('doctors')
    .select('*, specialty:specialties(name)')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Transform data to match existing structure if needed
  const transformedData = data.map(doc => ({
    id: doc.id,
    user: { name: doc.name },
    specialty: { name: doc.specialty?.name },
    experience_years: doc.experience_years,
    rating: doc.rating,
    fee: doc.fee,
    image: doc.image_url
  }));

  return NextResponse.json(transformedData);
}
