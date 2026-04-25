/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  type: 'Villa' | 'Apartment' | 'House';
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  description: string;
  featured?: boolean;
}

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Sovereign Estate',
    location: 'Ahodwo, Kumasi',
    price: '$245,000',
    type: 'Villa',
    beds: 4,
    baths: 4.5,
    sqft: 3200,
    image: 'https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&q=80&w=1200',
    description: 'A masterpiece of modern tropical architecture, featuring floor-to-ceiling windows and premium African hardwood finishes.',
    featured: true
  },
  {
    id: '2',
    title: 'Emerald Gardens',
    location: 'Airport Residential, Accra',
    price: '$310,000',
    type: 'House',
    beds: 5,
    baths: 5,
    sqft: 4100,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
    description: 'Experience luxury living in the heart of the city with a private courtyard and smart home integration.',
    featured: true
  },
  {
    id: '3',
    title: 'Heritage Heights',
    location: 'Ridge, Kumasi',
    price: '$120,000',
    type: 'Apartment',
    beds: 2,
    baths: 2,
    sqft: 1450,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
    description: 'Brimming with character, these modern apartments offer breathtaking views of the city skyline.',
    featured: false
  },
  {
    id: '4',
    title: 'The Zenith Villa',
    location: 'East Legon, Accra',
    price: '$450,000',
    type: 'Villa',
    beds: 6,
    baths: 6.5,
    sqft: 5500,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    description: 'An architectural marvel offering unparalleled privacy and luxury features including a rooftop terrace.',
    featured: false
  }
];
