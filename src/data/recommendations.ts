
export type FurnitureItem = {
  id: string
  name: string
  category: string
  thumbnail: string
}

export type RoomVariation = {
  id: string
  heroImage: string
  furniture: FurnitureItem[]
  designerTip: string
}

export type StylePreset = {
  id: string
  title: string
  description: string
  palette: string[]
  variations: RoomVariation[]
}

const imagePath = (filename: string) => `/images/inspired/${filename}`

export const recommendations: StylePreset[] = [
  {
    id: 'warm-japandi',
    title: 'Warm Japandi',
    description:
      'A peaceful bedroom combining Japanese simplicity with Scandinavian warmth.',
    palette: ['#D8C3A5', '#F2EDE4', '#8C7865', '#5C5147'],
    variations: [
      {
        id: 'japandi-1',
        heroImage: imagePath('japandi-bedroom-1.png'),
        designerTip:
          'Combine natural wood, soft neutral fabrics and uncluttered spaces.',
        furniture: [
          {
            id: 'japandi-bed-1',
            name: 'Low Wooden Bed',
            category: 'Bed',
            thumbnail: imagePath('japandi-bed-1.png'),
          },
          {
            id: 'japandi-table-1',
            name: 'Oak Bedside Table',
            category: 'Storage',
            thumbnail: imagePath('japandi-table-1.png'),
          },
          {
            id: 'japandi-chair-1',
            name: 'Linen Accent Chair',
            category: 'Seating',
            thumbnail: imagePath('japandi-chair-1.png'),
          },
        ],
      },
      {
        id: 'japandi-2',
        heroImage: imagePath('japandi-bedroom-2.png'),
        designerTip:
          'Use rounded furniture and warm lighting to create a softer atmosphere.',
        furniture: [
          {
            id: 'japandi-bed-2',
            name: 'Natural Oak Bed',
            category: 'Bed',
            thumbnail: imagePath('japandi-bed-2.png'),
          },
          {
            id: 'japandi-table-2',
            name: 'Rounded Nightstand',
            category: 'Storage',
            thumbnail: imagePath('japandi-table-2.png'),
          },
          {
            id: 'japandi-lamp-2',
            name: 'Warm Table Lamp',
            category: 'Lighting',
            thumbnail: imagePath('japandi-lamp-2.png'),
          },
        ],
      },
    ],
  },

  {
    id: 'modern-minimalist',
    title: 'Modern Minimalist',
    description:
      'A clean, architectural bedroom focused on simplicity, geometry and function.',
    palette: ['#F5F5F2', '#D9D9D4', '#A6A6A0', '#333532'],
    variations: [
      {
        id: 'minimalist-1',
        heroImage: imagePath('minimalist-bedroom-1.png'),
        designerTip:
          'Keep the furniture simple and leave enough open space around each piece.',
        furniture: [
          {
            id: 'minimalist-bed-1',
            name: 'Platform Bed',
            category: 'Bed',
            thumbnail: imagePath('minimalist-bed-1.png'),
          },
          {
            id: 'minimalist-table-1',
            name: 'Minimalist Nightstand',
            category: 'Storage',
            thumbnail: imagePath('minimalist-table-1.png'),
          },
          {
            id: 'minimalist-lamp-1',
            name: 'Modern Pendant Light',
            category: 'Lighting',
            thumbnail: imagePath('minimalist-lamp-1.png'),
          },
        ],
      },
      {
        id: 'minimalist-2',
        heroImage: imagePath('minimalist-bedroom-2.png'),
        designerTip:
          'Choose a restrained color palette and furniture with clean lines.',
        furniture: [
          {
            id: 'minimalist-bed-2',
            name: 'Upholstered Bed',
            category: 'Bed',
            thumbnail: imagePath('minimalist-bed-2.png'),
          },
          {
            id: 'minimalist-desk-2',
            name: 'Compact Writing Desk',
            category: 'Workspace',
            thumbnail: imagePath('minimalist-desk-2.png'),
          },
          {
            id: 'minimalist-rug-2',
            name: 'Neutral Area Rug',
            category: 'Rug',
            thumbnail: imagePath('minimalist-rug-2.png'),
          },
        ],
      },
    ],
  },

  {
    id: 'mid-century-modern',
    title: 'Mid-Century Modern',
    description:
      'A distinctive retro-inspired bedroom with sculptural furniture, rich walnut and warm accent colors.',
    palette: ['#81543B', '#B85B35', '#D8AD48', '#EDE2D1'],
    variations: [
      {
        id: 'midcentury-1',
        heroImage: imagePath('midcentury-bedroom-1.png'),
        designerTip:
          'Pair walnut furniture with tapered legs and one or two bold retro accent colors.',
        furniture: [
          {
            id: 'midcentury-bed-1',
            name: 'Walnut Bed Frame',
            category: 'Bed',
            thumbnail: imagePath('midcentury-bed-1.png'),
          },
          {
            id: 'midcentury-table-1',
            name: 'Walnut Bedside Table',
            category: 'Storage',
            thumbnail: imagePath('midcentury-table-1.png'),
          },
          {
            id: 'midcentury-chair-1',
            name: 'Burnt Orange Accent Chair',
            category: 'Seating',
            thumbnail: imagePath('midcentury-chair-1.png'),
          },
        ],
      },
      {
        id: 'midcentury-2',
        heroImage: imagePath('midcentury-bedroom-2.png'),
        designerTip:
          'Mix vintage-inspired silhouettes with warm wood and carefully chosen olive or mustard accents.',
        furniture: [
          {
            id: 'midcentury-bed-2',
            name: 'Retro Upholstered Bed',
            category: 'Bed',
            thumbnail: imagePath('midcentury-bed-2.png'),
          },
          {
            id: 'midcentury-dresser-2',
            name: 'Walnut Dresser',
            category: 'Storage',
            thumbnail: imagePath('midcentury-table-2.png'),
          },
          {
            id: 'midcentury-lamp-2',
            name: 'Retro Bedside Lamp',
            category: 'Lighting',
            thumbnail: imagePath('midcentury-lamp-2.png'),
          },
        ],
      },
    ],
  },

  {
    id: 'organic-bohemian',
    title: 'Organic Bohemian',
    description:
      'An expressive, nature-inspired bedroom layered with woven textures, earthy colors and handcrafted details.',
    palette: ['#B96548', '#D8BFA2', '#F1E7D7', '#65704D'],
    variations: [
      {
        id: 'bohemian-1',
        heroImage: imagePath('bohemian-bedroom-1.png'),
        designerTip:
          'Layer natural fibres, terracotta accents and greenery to create a relaxed, expressive space.',
        furniture: [
          {
            id: 'bohemian-bed-1',
            name: 'Rattan Bed Frame',
            category: 'Bed',
            thumbnail: imagePath('bohemian-bed-1.png'),
          },
          {
            id: 'bohemian-table-1',
            name: 'Handcrafted Bedside Table',
            category: 'Storage',
            thumbnail: imagePath('bohemian-table-1.png'),
          },
          {
            id: 'bohemian-rug-1',
            name: 'Woven Jute Rug',
            category: 'Rug',
            thumbnail: imagePath('bohemian-rug-1.png'),
          },
        ],
      },
      {
        id: 'bohemian-2',
        heroImage: imagePath('bohemian-bedroom-2.png'),
        designerTip:
          'Combine a distinctive rattan headboard with layered textiles and handmade decorative pieces.',
        furniture: [
          {
            id: 'bohemian-bed-2',
            name: 'Curved Rattan Bed',
            category: 'Bed',
            thumbnail: imagePath('bohemian-bed-2.png'),
          },
          {
            id: 'bohemian-chair-2',
            name: 'Woven Accent Chair',
            category: 'Seating',
            thumbnail: imagePath('bohemian-chair-2.png'),
          },
          {
            id: 'bohemian-lamp-2',
            name: 'Natural Fibre Floor Lamp',
            category: 'Lighting',
            thumbnail: imagePath('bohemian-lamp-2.png'),
          },
        ],
      },
    ],
  },
]
