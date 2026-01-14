import { NextResponse } from 'next/server';

const cities = [
  { id: 1, name: 'Dhaka' },
  { id: 2, name: 'Chittagong' },
  { id: 3, name: 'Sylhet' },
  { id: 4, name: 'Khulna' },
  { id: 5, name: 'Rajshahi' },
  { id: 6, name: 'Barisal' },
  { id: 7, name: 'Rangpur' },
  { id: 8, name: 'Mymensingh' },
];

export async function GET() {
  return NextResponse.json(cities);
}
