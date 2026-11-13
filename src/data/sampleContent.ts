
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
  modelPath?: string
  description: string
  rooms: string[]
  styles: string[]
}



export const popularFurniture: FurnitureItem[] = [
  {
    id: 'chair',
    name: 'Upholstered Accent Chair',
    image: '/furniture/chair.webp',
    modelPath: '/models/chair.glb',
    description:
      'A contemporary upholstered accent chair for a comfortable and welcoming living space.',
    rooms: ['Living Room', 'Bedroom', 'Office'],
    styles: ['Modern', 'Scandinavian', 'Minimalist'],
  },
  {
    id: 'table',
    name: 'Wooden Side Table',
    image: '/furniture/table.webp',
    modelPath: '/models/table.glb',
    description:
      'A natural wooden table with a simple and functional design for everyday living.',
    rooms: ['Living Room', 'Bedroom', 'Dining Room'],
    styles: ['Japandi', 'Minimalist', 'Scandinavian'],
  },
  {
    id: 'lamp',
    name: 'Modern Floor Lamp',
    image: '/furniture/lamp.webp',
    modelPath: '/models/lamp.glb',
    description:
      'A contemporary floor lamp that adds warm lighting and elegance to your interior.',
    rooms: ['Living Room', 'Bedroom'],
    styles: ['Modern', 'Minimalist', 'Luxury'],
  },
  {
    id: 'table-lamp',
    name: 'Marble Table Lamp',
    image: '/furniture/table-lamp.webp',
    modelPath: '/models/table-lamp.glb',
    description:
      'A compact marble and brass table lamp suitable for bedside tables and desks.',
    rooms: ['Bedroom', 'Living Room', 'Office'],
    styles: ['Modern', 'Minimalist', 'Luxury'],
  },
  {
    id: 'wardrobe',
    name: 'Two-Door Wardrobe',
    image: '/furniture/wardrobe.webp',
    modelPath: '/models/wardrobe.glb',
    description:
      'A practical two-door wardrobe with a natural oak-effect finish for bedroom storage.',
    rooms: ['Bedroom'],
    styles: ['Modern', 'Scandinavian', 'Minimalist'],
  },
  {
    id: 'armchair',
    name: 'Wooden Frame Armchair',
    image: '/furniture/armchair.webp',
    modelPath: '/models/armchair.glb',
    description:
      'A comfortable upholstered armchair featuring an exposed wooden frame.',
    rooms: ['Living Room', 'Bedroom'],
    styles: ['Modern', 'Scandinavian', 'Minimalist'],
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
    image: '/images/categories/chairs.png',
    description: 'Dining, lounge and armchairs',
  },
  {
    label: 'Tables',
    image: '/images/categories/tables.png',
    description: 'Coffee, dining and side tables',
  },
  {
    label: 'Sofas',
    image: '/images/categories/sofas.png',
    description: 'Sofas and lounge seating',
  },
  {
    label: 'Lighting',
    image: '/images/categories/lighting.png',
    description: 'Lamps and pendant lights',
  },
  {
    label: 'Beds',
    image: '/images/categories/Beds.png',
    description: 'Bed frames, headboards and bedroom furniture',
  },
  {
    label: 'Storage',
    image: '/images/categories/storage.png',
    description: 'Wardrobes, cabinets and shelving',
  },
  {
    label: 'Desks & Office',
    image: '/images/categories/desk&office.png',
    description: 'Desks, office chairs and workstations',
  },
  {
    label: 'Home Decor',
    image: '/images/categories/homedecor.png',
    description: 'Vases, mirrors, artwork and accessories',
  },
  {
    label: 'Rugs & Carpets',
    image: '/images/categories/rugs&carpets.png',
    description: 'Area rugs, carpets and floor coverings',
  },
]



