
export type CatalogProduct = {
  id: string
  name: string
  category: string
  rooms: string[]
  styles: string[]
  image: string
  price: number
  material: string
  colors: string[]
}

export const furnitureCategories: Record<string, string[]> = {
  Bedroom: [
    'Beds',
    'Nightstands',
    'Wardrobes',
    'Dressers',
    'Bedroom Chairs',
    'Lighting',
  ],
  'Living Room': [
    'Sofas',
    'Armchairs',
    'Coffee Tables',
    'TV Consoles',
    'Shelving',
    'Lighting',
  ],
  Kitchen: [
    'Kitchen Cabinets',
    'Kitchen Islands',
    'Bar Stools',
    'Storage',
    'Dining Chairs',
    'Lighting',
  ],
  'Dining Room': [
    'Dining Tables',
    'Dining Chairs',
    'Sideboards',
    'Display Cabinets',
    'Bar Carts',
    'Lighting',
  ],
  Office: [
    'Desks',
    'Office Chairs',
    'Bookcases',
    'Storage',
    'Desk Lamps',
    'Accessories',
  ],
}

// Demonstration catalogue data.
// Names, prices, materials and colours are examples.
// Images are online Unsplash references.

export const furnitureCatalog: CatalogProduct[] = [
  // ========================================
  // BEDROOM
  // ========================================
  {
    id: 'bed-001',
    name: 'Mori Upholstered Bed',
    category: 'Beds',
    rooms: ['Bedroom'],
    styles: ['Japandi', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=85',
    price: 1299,
    material: 'Fabric and wood',
    colors: ['Beige', 'Grey'],
  },
  {
    id: 'bed-002',
    name: 'Noma Wooden Bed',
    category: 'Beds',
    rooms: ['Bedroom'],
    styles: ['Scandinavian', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=85&sat=-60',
    price: 1599,
    material: 'Solid wood',
    colors: ['Natural oak', 'Walnut'],
  },
  {
    id: 'nightstand-001',
    name: 'Luma Bedside Table',
    category: 'Nightstands',
    rooms: ['Bedroom'],
    styles: ['Japandi', 'Scandinavian'],
    image:
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=85',
    price: 299,
    material: 'Wood',
    colors: ['Natural oak', 'White'],
  },
  {
    id: 'wardrobe-001',
    name: 'Sora Wardrobe',
    category: 'Wardrobes',
    rooms: ['Bedroom'],
    styles: ['Minimalist', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=85',
    price: 1899,
    material: 'Engineered wood',
    colors: ['White', 'Oak'],
  },
  {
    id: 'dresser-001',
    name: 'Mika Six-Drawer Dresser',
    category: 'Dressers',
    rooms: ['Bedroom'],
    styles: ['Scandinavian', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1551298370-9d3d53740c72?auto=format&fit=crop&w=800&q=85',
    price: 899,
    material: 'Engineered wood',
    colors: ['Oak', 'White'],
  },
  {
    id: 'bedroom-chair-001',
    name: 'Luna Bedroom Chair',
    category: 'Bedroom Chairs',
    rooms: ['Bedroom'],
    styles: ['Japandi', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=85',
    price: 399,
    material: 'Fabric and wood',
    colors: ['Cream', 'Beige'],
  },
  {
    id: 'bedroom-light-001',
    name: 'Aura Bedside Lamp',
    category: 'Lighting',
    rooms: ['Bedroom'],
    styles: ['Japandi', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85',
    price: 159,
    material: 'Metal',
    colors: ['Black', 'White'],
  },

  // ========================================
  // LIVING ROOM
  // ========================================
  {
    id: 'sofa-001',
    name: 'Mori Three-Seater Sofa',
    category: 'Sofas',
    rooms: ['Living Room'],
    styles: ['Modern', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85',
    price: 2199,
    material: 'Fabric and wood',
    colors: ['Beige', 'Grey'],
  },
  {
    id: 'armchair-001',
    name: 'Noma Lounge Chair',
    category: 'Armchairs',
    rooms: ['Living Room', 'Bedroom', 'Office'],
    styles: ['Japandi', 'Scandinavian'],
    image:
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=85&sat=-40',
    price: 799,
    material: 'Fabric and wood',
    colors: ['Cream', 'Olive'],
  },
  {
    id: 'coffee-table-001',
    name: 'Aki Coffee Table',
    category: 'Coffee Tables',
    rooms: ['Living Room'],
    styles: ['Japandi', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=800&q=85',
    price: 499,
    material: 'Wood',
    colors: ['Oak', 'Walnut'],
  },
  {
    id: 'tv-console-001',
    name: 'Sora TV Console',
    category: 'TV Consoles',
    rooms: ['Living Room'],
    styles: ['Minimalist', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85',
    price: 699,
    material: 'Engineered wood',
    colors: ['Oak', 'Black'],
  },
  {
    id: 'shelving-001',
    name: 'Kumo Open Shelving',
    category: 'Shelving',
    rooms: ['Living Room'],
    styles: ['Industrial', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=85',
    price: 459,
    material: 'Wood and metal',
    colors: ['Oak', 'Black'],
  },
  {
    id: 'living-light-001',
    name: 'Halo Floor Lamp',
    category: 'Lighting',
    rooms: ['Living Room'],
    styles: ['Modern', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85&sat=-70',
    price: 249,
    material: 'Metal',
    colors: ['Black', 'Brass'],
  },

  // ========================================
  // KITCHEN
  // ========================================
  {
    id: 'kitchen-cabinet-001',
    name: 'Forma Kitchen Cabinet',
    category: 'Kitchen Cabinets',
    rooms: ['Kitchen'],
    styles: ['Modern', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85',
    price: 1899,
    material: 'Engineered wood',
    colors: ['White', 'Oak'],
  },
  {
    id: 'kitchen-island-001',
    name: 'Aki Kitchen Island',
    category: 'Kitchen Islands',
    rooms: ['Kitchen'],
    styles: ['Modern', 'Scandinavian'],
    image:
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=85',
    price: 1499,
    material: 'Wood and stone',
    colors: ['White', 'Natural oak'],
  },
  {
    id: 'bar-stool-001',
    name: 'Rin Bar Stool',
    category: 'Bar Stools',
    rooms: ['Kitchen'],
    styles: ['Modern', 'Industrial'],
    image:
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=85&sat=-50',
    price: 199,
    material: 'Metal and wood',
    colors: ['Black', 'Oak'],
  },
  {
    id: 'kitchen-storage-001',
    name: 'Mori Kitchen Storage',
    category: 'Storage',
    rooms: ['Kitchen'],
    styles: ['Minimalist', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=85&sat=-30',
    price: 399,
    material: 'Engineered wood',
    colors: ['White', 'Oak'],
  },
  {
    id: 'dining-chair-001',
    name: 'Kiyo Dining Chair',
    category: 'Dining Chairs',
    rooms: ['Dining Room', 'Kitchen'],
    styles: ['Scandinavian', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=800&q=85',
    price: 249,
    material: 'Wood and fabric',
    colors: ['Natural oak', 'Cream'],
  },
  {
    id: 'kitchen-light-001',
    name: 'Nami Kitchen Pendant',
    category: 'Lighting',
    rooms: ['Kitchen'],
    styles: ['Industrial', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=85',
    price: 189,
    material: 'Metal',
    colors: ['Black', 'White'],
  },

  // ========================================
  // DINING ROOM
  // ========================================
  {
    id: 'dining-table-001',
    name: 'Hana Dining Table',
    category: 'Dining Tables',
    rooms: ['Dining Room'],
    styles: ['Scandinavian', 'Japandi'],
    image:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=85',
    price: 1099,
    material: 'Wood',
    colors: ['Natural oak', 'Walnut'],
  },
  {
    id: 'sideboard-001',
    name: 'Sora Dining Sideboard',
    category: 'Sideboards',
    rooms: ['Dining Room'],
    styles: ['Modern', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1538688423619-a81d3f23454b?auto=format&fit=crop&w=800&q=85',
    price: 799,
    material: 'Engineered wood',
    colors: ['Oak', 'Walnut'],
  },
  {
    id: 'display-cabinet-001',
    name: 'Mika Display Cabinet',
    category: 'Display Cabinets',
    rooms: ['Dining Room'],
    styles: ['Scandinavian', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85&sat=-40',
    price: 999,
    material: 'Wood and glass',
    colors: ['Oak', 'Black'],
  },
  {
    id: 'bar-cart-001',
    name: 'Luna Bar Cart',
    category: 'Bar Carts',
    rooms: ['Dining Room'],
    styles: ['Modern', 'Industrial'],
    image:
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=85&sat=-50',
    price: 329,
    material: 'Metal and glass',
    colors: ['Black', 'Gold'],
  },
  {
    id: 'dining-light-001',
    name: 'Hana Dining Pendant',
    category: 'Lighting',
    rooms: ['Dining Room'],
    styles: ['Japandi', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=85&sat=-50',
    price: 279,
    material: 'Metal',
    colors: ['Black', 'Brass'],
  },

  // ========================================
  // OFFICE
  // ========================================
  {
    id: 'desk-001',
    name: 'Forma Work Desk',
    category: 'Desks',
    rooms: ['Office'],
    styles: ['Minimalist', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=85',
    price: 699,
    material: 'Wood and metal',
    colors: ['Oak', 'Black'],
  },
  {
    id: 'office-chair-001',
    name: 'Ergo Office Chair',
    category: 'Office Chairs',
    rooms: ['Office'],
    styles: ['Modern', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=85',
    price: 599,
    material: 'Mesh and metal',
    colors: ['Black', 'Grey'],
  },
  {
    id: 'bookcase-001',
    name: 'Kumo Office Bookcase',
    category: 'Bookcases',
    rooms: ['Office'],
    styles: ['Industrial', 'Scandinavian'],
    image:
      'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=85&sat=-60',
    price: 549,
    material: 'Wood and metal',
    colors: ['Oak', 'Black'],
  },
  {
    id: 'office-storage-001',
    name: 'Forma Filing Cabinet',
    category: 'Storage',
    rooms: ['Office'],
    styles: ['Modern', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85&sat=-60',
    price: 299,
    material: 'Metal',
    colors: ['White', 'Black'],
  },
  {
    id: 'desk-lamp-001',
    name: 'Nami Desk Lamp',
    category: 'Desk Lamps',
    rooms: ['Office'],
    styles: ['Industrial', 'Modern'],
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85&sat=30',
    price: 129,
    material: 'Metal',
    colors: ['Black', 'Silver'],
  },
  {
    id: 'office-accessory-001',
    name: 'Mori Desk Organizer',
    category: 'Accessories',
    rooms: ['Office'],
    styles: ['Minimalist', 'Scandinavian'],
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=85&sat=-70',
    price: 89,
    material: 'Wood',
    colors: ['Natural oak', 'Black'],
  },
  {
    id: 'loveseat-001',
    name: 'Two-Seater Loveseat',
    category: 'Sofas',
    rooms: ['Living Room'],
    styles: ['Modern', 'Scandinavian', 'Minimalist'],
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85',
    price: 899,
    material: 'Fabric and wood',
    colors: ['Beige', 'Grey'],
  },
  {
    id: 'area-rug-001',
    name: 'Rectangular Area Rug',
    category: 'Rugs & Carpets',
    rooms: ['Living Room', 'Bedroom'],
    styles: ['Modern', 'Minimalist', 'Scandinavian'],
    image:
      'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=85',
    price: 199,
    material: 'Polypropylene',
    colors: ['Beige', 'Cream'],
  },
  {
    id: 'round-rug-001',
    name: 'Round Jute Rug',
    category: 'Rugs & Carpets',
    rooms: ['Living Room', 'Bedroom'],
    styles: ['Japandi', 'Bohemian', 'Scandinavian'],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85',
    price: 159,
    material: 'Natural jute',
    colors: ['Natural', 'Tan'],
  },
]
