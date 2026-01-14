import { NextResponse } from 'next/server';

const specialties = [
  { id: 1, name: 'Dermatologist' },
  { id: 2, name: 'Gynecologist' },
  { id: 3, name: 'Psychiatrist' },
  { id: 4, name: 'Pediatrician' },
  { id: 5, name: 'Urologist' },
];

export async function GET() {
  return NextResponse.json(specialties);
}
