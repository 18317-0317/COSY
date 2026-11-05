
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { popularFurniture, roomCollections } from '../data/sampleContent'
import './RoomCollectionScreen.css'

type RoomCollectionScreenProps = {
  room: string
  onBack: () => void
  onSelectCategory: (category: string, room: string) => void
  onSelectFurniture: (name: string) => void
}

const roomCategories: Record<string, string[]> = {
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

export function RoomCollectionScreen({
  room,
  onBack,
  onSelectCategory,
  onSelectFurniture,
}: RoomCollectionScreenProps) {
  const roomInfo = roomCollections.find((item) => item.label === room)
  const categories = roomCategories[room] ?? roomCategories.Bedroom

  const furniture = popularFurniture.filter((item) =>
    item.rooms.includes(room),
  )

  return (
    <section className="screen-page room-collection-screen">
      <button
        className="room-collection-back"
        type="button"
        onClick={onBack}
      >
        <ArrowLeft size={19} />
        <span>Back to Explore</span>
      </button>

      <header className="room-collection-hero">
        <img
          src={roomInfo?.image ?? '/images/rooms/bedroom.png'}
          alt={`${room} interior`}
        />
        <div className="room-collection-hero-overlay">
          <p className="screen-eyebrow">Find your style</p>
          <h1>{room}</h1>
          <p>Discover furniture to make your space feel like home.</p>
        </div>
      </header>

      <section
        className="room-collection-section"
        aria-labelledby="room-category-title"
      >
        <div className="room-collection-heading">
          <div>
            <p className="screen-eyebrow">Browse the collection</p>
            <h2 id="room-category-title">Shop by category</h2>
          </div>
        </div>

        <div className="room-category-grid">
          {categories.map((category, index) => (
            <button
              className="room-category-card"
              key={category}
              type="button"
              onClick={() => onSelectCategory(category, room)}
            >
              <span className="room-category-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="room-category-name">{category}</span>
              <ArrowRight
                className="room-category-arrow"
                size={17}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      <section
        className="room-collection-section"
        aria-labelledby="room-popular-title"
      >
        <div className="room-collection-heading">
          <div>
            <p className="screen-eyebrow">A little inspiration</p>
            <h2 id="room-popular-title">Popular furniture</h2>
          </div>
          <span className="room-collection-count">
            {furniture.length} items
          </span>
        </div>

        {furniture.length > 0 ? (
          <div className="room-collection-product-grid">
            {furniture.map((item) => (
              <button
                className="room-collection-product"
                key={item.name}
                type="button"
                onClick={() => onSelectFurniture(item.name)}
              >
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
                <span className="room-product-subtitle">
                  {item.styles.slice(0, 2).join(' · ')}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="room-collection-empty">
            <p>More furniture is on the way.</p>
            <span>We’ll add more pieces to this collection later.</span>
          </div>
        )}
      </section>
    </section>
  )
}
