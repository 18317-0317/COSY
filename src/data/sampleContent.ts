
export const sampleProjects = [
  {
    name: 'My calm retreat',
    detail: 'Bedroom · Japandi',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=85',
  },
  {
    name: 'Gathering space',
    detail: 'Living room · Modern',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85',
  },
]

export const roomCollections = [
  {
    label: 'Bedroom',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=85',
  },
  {
    label: 'Living Room',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85',
  },
  {
    label: 'Kitchen',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85',
  },
  {
    label: 'Dining Room',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=85',
  },
  {
    label: 'Office',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=85',
  },
]

export const styleCollections = [
  'Japandi',
  'Scandinavian',
  'Minimalist',
  'Modern',
  'Industrial',
  'Luxury',
  'Bohemian',
]

export type FurnitureItem = {
  id: string
  name: string
  image: string
  modelPath: string
  description: string
  rooms: string[]
  styles: string[]
}


export const popularFurniture: FurnitureItem[] = [
  {
    id: 'chair',
    name: 'COSY Accent Chair',
    image: '/furniture/chair.webp',
    modelPath: '/models/chair.glb',
    description:
      'A contemporary upholstered accent chair for a comfortable and welcoming living space.',
    rooms: ['Living Room', 'Bedroom', 'Office'],
    styles: ['Modern', 'Scandinavian', 'Minimalist'],
  },
  {
    id: 'table',
    name: 'COSY Wooden Table',
    image: '/furniture/table.webp',
    modelPath: '/models/table.glb',
    description:
      'A natural wooden table with a simple and functional design for everyday living.',
    rooms: ['Living Room', 'Bedroom', 'Dining Room'],
    styles: ['Japandi', 'Minimalist', 'Scandinavian'],
  },
  {
    id: 'lamp',
    name: 'COSY Floor Lamp',
    image: '/furniture/lamp.webp',
    modelPath: '/models/lamp.glb',
    description:
      'A contemporary floor lamp that adds warm lighting and elegance to your interior.',
    rooms: ['Living Room', 'Bedroom'],
    styles: ['Modern', 'Minimalist', 'Luxury'],
  },
]

export type FurnitureCategory = {
  label: string
  image: string
  description: string
}

export const furnitureCategories: FurnitureCategory[] = [
  {
    label: 'Chairs',
    image: '/furniture/chair.webp',
    description: 'Dining, lounge and armchairs',
  },
  {
    label: 'Tables',
    image: '/furniture/table.webp',
    description: 'Coffee, dining and side tables',
  },
  {
    label: 'Sofas',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=85',
    description: 'Sofas and lounge seating',
  },
  {
    label: 'Lighting',
    image: '/furniture/lamp.webp',
    description: 'Lamps and pendant lights',
  },
]
